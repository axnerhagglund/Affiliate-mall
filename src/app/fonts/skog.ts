import { Outfit } from "next/font/google";

/** Skog: Outfit for text and headings (globals.css points --font-heading at it), bold and tightly tracked in headings. */
const outfit = Outfit({ variable: "--font-body", subsets: ["latin"] });

export const fontClass = outfit.variable;
