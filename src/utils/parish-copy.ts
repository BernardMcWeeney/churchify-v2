// Refresh the original starter copy on installed sites while respecting edits.
export function seedText(value: string | null | undefined, original: string, revised: string) {
	return value && value !== original ? value : revised;
}
