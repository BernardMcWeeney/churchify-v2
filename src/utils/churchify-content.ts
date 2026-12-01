import type { MediaValue } from "emdash";

export const pageCopy = {
	home: {
		title: "A better website for your parish.",
		excerpt: "Mass times, bulletins, donations and livestreams in one place. We build and look after Catholic parish websites across Ireland.",
	},
	about: {
		title: "A website partner for your parish.",
		excerpt: "Churchify is run by Bernard McWeeney in County Meath. We design and look after Catholic parish websites across Ireland, working directly with parish priests and secretaries.",
	},
	parishes: {
		title: "Our parish websites.",
		excerpt: "Explore live parish websites and see how each serves its own community.",
	},
	features: {
		title: "Everything your parish needs online.",
		excerpt: "Help parishioners find Mass times, follow what’s happening and stay connected throughout the week.",
	},
	pricing: {
		title: "One clear price for your parish.",
		excerpt: "A one-off website build, with hosting and ongoing support covered by a single annual fee.",
	},
	contact: {
		title: "Let’s talk about your parish.",
		excerpt: "Tell us what your parish needs. If you have a website already, include the link in your message.",
	},
};

export const previousPageCopy = {
	home: {
		title: ["A website for your parish", "Parish websites"],
		excerpt: [
			"We build and look after your parish website. People can find Mass times, the weekly bulletin and parish notices in one place.",
			"We design, build and look after Catholic parish websites across Ireland, with Mass times, bulletins, donations and livestreams all in one place.",
		],
	},
	about: {
		title: ["About Churchify", "Built around parish life."],
		excerpt: [
			"One product. One audience. One promise. We build dependable parish websites.",
			"Churchify is a specialist website service for Catholic parishes across Ireland. We work directly with parish priests and secretaries, from the first conversation through to ongoing support.",
		],
	},
	parishes: {
		title: ["Examples of parish websites", "Parish website showcase"],
		excerpt: ["Live parish websites with real local imagery, daily content, Mass times, donations, livestream and parish notices — built around the needs of each community."],
	},
	features: {
		title: ["What’s included", "The complete parish website"],
		excerpt: ["Everything your parish needs online — designed, built and managed for you. One clear product, one calm workflow."],
	},
	pricing: {
		title: ["Parish website prices", "Simple, transparent pricing"],
		excerpt: [
			"There’s a one-off cost to build your website and a yearly fee for hosting and support.",
			"One clear Churchify package for parishes: €2,000 setup, then €500 per year — fully managed.",
		],
	},
	contact: {
		title: ["Talk to us about your parish", "Get in touch"],
		excerpt: [
			"Tell us your parish name and what you need. If you’d prefer a phone call, include your number.",
			"Ready to bring your parish online? We'd love to hear from you.",
			"Tell us a little about your parish and what you need. If you have a website already, include the link. If you’d prefer a call, leave your number.",
		],
	},
};

export function pageText(page: keyof typeof pageCopy, field: "title" | "excerpt", value?: string) {
	return value && !previousPageCopy[page][field].includes(value) ? value : pageCopy[page][field];
}

export const duleekPhoto: MediaValue = {
	id: "seed:/parishes/duleek-aerial.webp",
	src: "/parishes/duleek-aerial.webp",
	provider: "external",
	alt: "Duleek village and its parish church surrounded by fields in County Meath",
	width: 1024,
	height: 682,
};

export const featuredParishes = ["donore-rossnaree-parish", "bohermeen-parish", "st-marys-drogheda-parish"];

export const principalFeatures = [
	{ slug: "mass-times", title: "Mass times", summary: "Show clear schedules for each church, with room for holy days and seasonal changes.", icon: "clock" },
	{ slug: "easy-to-edit", title: "Easy editing", summary: "Put up a notice or upload the weekly bulletin in a few steps. We’ll show your team how.", icon: "edit" },
	{ slug: "pastoral-areas", title: "Pastoral areas", summary: "Link neighbouring parishes and make shared schedules, services and contacts easy to find.", icon: "network" },
	{ slug: "online-donations", title: "Online donations", summary: "Give parishioners a straightforward way to support the parish online through Stripe.", icon: "heart" },
	{ slug: "livestream-integration", title: "Livestreamed Mass", summary: "Put your existing stream where parishioners can easily find it, wherever they’re watching from.", icon: "play" },
	{ slug: "daily-liturgical-content", title: "Daily liturgical content", summary: "Share daily readings, feast days and other prayer resources that update automatically.", icon: "book" },
] as const;

export const testimonials = [
	{
		slug: "donore-rossnaree-parish",
		logo: "/parishes/logos/donore.webp",
		quote: "Many parishioners have complimented the website design and how easy the website is to use.",
		name: "Fr. Mark English",
		role: "Donore & Rossnaree Parish",
		image: "/parishes/donore-church.webp",
		imageAlt: "Nativity of Our Lady Church, Donore",
	},
	{
		slug: "bohermeen-parish",
		logo: "/parishes/logos/bohermeen.webp",
		quote: "The finished website is easy to navigate, simple to manage, and provides parishioners with quick access to important information and updates.",
		name: "Bohermeen Parish",
		role: "County Meath",
		image: "/parishes/bohermeen-church.webp",
		imageAlt: "St Ultan’s Church, Bohermeen",
	},
	{
		slug: "ballivor-kildalkey-parish",
		logo: "/parishes/logos/ballivor.webp",
		quote: "He has provided us with an outstanding website which we love to use.",
		name: "Parish Secretary",
		role: "Ballivor & Kildalkey Parish",
		image: "/parishes/ballivor-church.jpg",
		imageAlt: "St Columbanus Church, Ballivor",
	},
	{
		slug: "duleek-bellewstown-parish",
		logo: "/parishes/logos/duleek.webp",
		quote: "Bernard was just great. He is very professional and he knew exactly what we wanted and needed.",
		name: "Fr. John Conlon",
		role: "Duleek & Bellewstown Parish",
		image: "/parishes/duleek-aerial.webp",
		imageAlt: "Duleek village and parish church",
	},
];

export const faq = [
	{
		question: "Can you move our existing parish website?",
		answer: "Yes. We’ll review your current site with you and agree which pages, notices and bulletins to bring across. We can also help connect your existing domain when the new site goes live.",
	},
	{
		question: "Can the parish office make its own updates?",
		answer: "Yes. Your team can change Mass times, upload the weekly bulletin and publish notices. Training is included, and you can contact Churchify for help.",
	},
	{
		question: "Can we keep our current livestream?",
		answer: "Yes. We’ll link to or embed your existing stream where the provider allows it. That includes services such as YouTube, ChurchServices.tv and Church TV.",
	},
	{
		question: "How do online donations work?",
		answer: "We help your parish set up Stripe and connect it to the website. Donations go to the parish’s Stripe account. Stripe’s payment processing fees apply.",
	},
];

export const parishProjects: Record<string, { heading: string; features: string[] }> = {
	"donore-rossnaree-parish": {
		heading: "Mass times, bulletins and giving in one place",
		features: ["mass-times", "notices-and-bulletin", "online-donations"],
	},
	"drumconrath-parish": {
		heading: "Daily prayer alongside the parish bulletin",
		features: ["daily-liturgical-content", "livestream-integration", "notices-and-bulletin"],
	},
	"bohermeen-parish": {
		heading: "A clear home for weekly updates and parish information",
		features: ["notices-and-bulletin", "mass-times", "easy-to-edit"],
	},
	"holy-family-drogheda-parish": {
		heading: "Mass times and parish news, easy to find on a phone",
		features: ["mass-times", "notices-and-bulletin", "online-donations"],
	},
	"ballivor-kildalkey-parish": {
		heading: "One website for two parish communities",
		features: ["mass-times", "notices-and-bulletin", "online-donations"],
	},
	"oldcastle-moylagh-parish": {
		heading: "From the weekly newsletter to the daily readings",
		features: ["notices-and-bulletin", "daily-liturgical-content", "online-donations"],
	},
	"duleek-bellewstown-parish": {
		heading: "Keeping parishioners connected through live Mass",
		features: ["livestream-integration", "notices-and-bulletin", "mass-times"],
	},
	"st-marys-drogheda-parish": {
		heading: "Daily readings and Mass times with a strong local identity",
		features: ["daily-liturgical-content", "mass-times", "notices-and-bulletin"],
	},
	"slane-monknewtown-parish": {
		heading: "One Mass schedule for Slane and Monknewtown",
		features: ["mass-times", "livestream-integration", "daily-liturgical-content"],
	},
};

export const slaneScreenshot: MediaValue = {
	id: "seed:/parishes/screenshots/slane-monknewtown-parish.webp",
	src: "/parishes/screenshots/slane-monknewtown-parish.webp",
	provider: "external",
	alt: "Homepage of Slane & Monknewtown Parish, with links to Mass times and live Mass",
	width: 1600,
	height: 1000,
};

export function projectScreenshot(slug: string, value?: MediaValue | null) {
	return value || (slug === "slane-monknewtown-parish" ? slaneScreenshot : null);
}
