// Input rules. Each check returns what to tell the user, or null when the input is fine.

export const promptLimit = 500;
export const photoTypes = ["image/jpeg", "image/png", "image/webp"];
export const photoLimit = 10 * 1024 * 1024;

export function checkPrompt(prompt: string): string | null {
  const text = prompt.trim();
  if (!text) return "Describe the ad first.";
  if (text.length > promptLimit) return `Keep it to ${promptLimit} characters.`;
  return null;
}

export function checkPhoto(file: { type: string; size: number }): string | null {
  if (!photoTypes.includes(file.type)) return "Use a JPG, PNG or WebP.";
  if (file.size > photoLimit) return "That file is over 10 MB.";
  return null;
}
