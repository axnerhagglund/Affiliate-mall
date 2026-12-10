import { Albert_Sans, Figtree } from "next/font/google";

/** Nordisk: Figtree for text, Albert Sans (set light and large) for headings. */
const body = Figtree({ variable: "--font-body", subsets: ["latin"] });
const heading = Albert_Sans({ variable: "--font-heading", subsets: ["latin"] });

export const fontClass = `${body.variable} ${heading.variable}`;
