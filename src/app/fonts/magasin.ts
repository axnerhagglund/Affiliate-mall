import { Fraunces, Source_Serif_4 } from "next/font/google";

/** Magasin: Source Serif 4 for text, Fraunces for headings, both with italics. */
const body = Source_Serif_4({ variable: "--font-body", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });
const heading = Fraunces({ variable: "--font-heading", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"] });

export const fontClass = `${body.variable} ${heading.variable}`;
