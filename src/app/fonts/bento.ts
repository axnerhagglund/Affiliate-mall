import { Manrope } from "next/font/google";

/** Bento: Manrope for text and headings (globals.css points --font-heading at it). */
const manrope = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const fontClass = manrope.variable;
