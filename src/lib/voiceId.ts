import { createHash } from "node:crypto";

/** The file name of a recorded text. It changes with the text, so an edited lesson never plays an old recording.
 *  Only for the server: in the browser node:crypto would add 400 KB. */
export const voiceId = (lang: "en" | "ta", text: string) => `${lang}-${createHash("sha1").update(text).digest("hex").slice(0, 14)}`;
