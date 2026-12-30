import { Plus_Jakarta_Sans } from "next/font/google";

/** Glas: Plus Jakarta Sans for text and headings (globals.css points --font-heading at it). */
const jakarta = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });

export const fontClass = jakarta.variable;
