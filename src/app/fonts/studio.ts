import { Geist } from "next/font/google";

/** Studio: Geist for text and headings (globals.css points --font-heading at it), medium weight, tight tracking. */
const geist = Geist({ variable: "--font-body", subsets: ["latin"] });

export const fontClass = geist.variable;
