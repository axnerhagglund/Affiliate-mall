import { Archivo, Instrument_Sans, JetBrains_Mono } from "next/font/google";

/** Modern: Instrument Sans for text, wide Archivo for headings, JetBrains Mono for figures and labels. */
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });
const heading = Archivo({ variable: "--font-heading", subsets: ["latin"], axes: ["wdth"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const fontClass = `${body.variable} ${heading.variable} ${mono.variable}`;
