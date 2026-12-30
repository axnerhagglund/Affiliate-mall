import { Bricolage_Grotesque, Nunito } from "next/font/google";

/** Lekfull: Nunito for text, Bricolage Grotesque (heavy and condensed) for headings. */
const body = Nunito({ variable: "--font-body", subsets: ["latin"] });
const heading = Bricolage_Grotesque({ variable: "--font-heading", subsets: ["latin"], axes: ["wdth", "opsz"] });

export const fontClass = `${body.variable} ${heading.variable}`;
