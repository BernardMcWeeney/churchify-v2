import { env } from "cloudflare:workers";
import { defaultEmail } from "./site";

export const contactSubjects = ["New parish website", "Question about Churchify", "Other"] as const;

export const contactLimits = { name: 120, email: 254, parish: 160, message: 3000 };
const maxRequestBytes = 48 * 1024;

const blankValues = {
	name: "",
	email: "",
	parish: "",
	subject: "",
	message: "",
	consent: false,
};

type ContactValues = typeof blankValues;
type ContactErrors = Partial<Record<keyof ContactValues, string>>;

interface ContactFailure {
	status: number;
	message: string;
	values: ContactValues;
	errors: ContactErrors;
}

function failure(status: number, message: string, values = blankValues, errors: ContactErrors = {}): ContactFailure {
	return { status, message, values, errors };
}

async function parseBody(request: Request) {
	if (Number(request.headers.get("content-length")) > maxRequestBytes || !request.body) return null;
	const reader = request.body.getReader();
	const decoder = new TextDecoder();
	let bytes = 0;
	let text = "";
	try {
		for (;;) {
			const { value, done } = await reader.read();
			if (done) return new URLSearchParams(text + decoder.decode());
			bytes += value.byteLength;
			if (bytes > maxRequestBytes) {
				await reader.cancel();
				return null;
			}
			text += decoder.decode(value, { stream: true });
		}
	} finally {
		reader.releaseLock();
	}
}

function escapeHtml(text: string) {
	return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export async function submitContact(request: Request): Promise<ContactFailure | null> {
	const origin = request.headers.get("origin");
	if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") {
		return failure(403, "Open the Churchify contact page to send a message.");
	}
	if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/x-www-form-urlencoded") {
		return failure(415, "Open the contact page and submit the form again.");
	}

	const input = await parseBody(request).catch(() => null);
	if (!input) return failure(413, "Your message is too long. Please shorten it and try again.");
	if (input.get("company_website")?.trim()) return null;

	const read = (field: keyof ContactValues) => input.get(field)?.trim() ?? "";
	const values: ContactValues = {
		name: read("name"),
		email: read("email"),
		parish: read("parish"),
		subject: read("subject"),
		message: read("message"),
		consent: read("consent") === "yes",
	};
	const subject = contactSubjects.find((option) => option === values.subject);
	const errors: ContactErrors = {};
	if (!values.name || values.name.length > contactLimits.name) errors.name = "Enter your name.";
	if (values.email.length > contactLimits.email || !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/u.test(values.email)) {
		errors.email = "Enter a valid email address.";
	}
	if (values.parish.length > contactLimits.parish) errors.parish = "Enter a shorter parish name.";
	if (!subject) errors.subject = "Choose a subject.";
	if (!values.message || values.message.length > contactLimits.message) errors.message = "Enter a message of up to 3,000 characters.";
	if (!values.consent) errors.consent = "Confirm that we can use your details to reply.";
	if (Object.keys(errors).length) return failure(422, "Check the highlighted fields and try again.", values, errors);

	try {
		const visitor = request.headers.get("cf-connecting-ip") || "unknown";
		const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: visitor });
		if (!success) return failure(429, "Too many messages were submitted. Please wait a minute and try again.", values);

		const text = [
			`Name: ${values.name}`,
			`Email: ${values.email}`,
			`Parish: ${values.parish || "Not provided"}`,
			"",
			values.message,
		].join("\n");
		await env.EMAIL.send({
			from: { email: "cms@notify.churchify.ie", name: "Churchify" },
			to: defaultEmail,
			replyTo: values.email,
			subject: `Churchify enquiry: ${subject}`,
			text,
			html: `<pre style="font:inherit;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
		});
		return null;
	} catch (error) {
		const code = error instanceof Error ? Reflect.get(error, "code") : undefined;
		console.error({ event: "contact_email_failed", code: typeof code === "string" ? code : "unknown" });
		return failure(503, "We couldn’t send your message. Please try again or email us directly.", values);
	}
}
