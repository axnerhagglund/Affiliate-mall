import { Karla, Young_Serif } from "next/font/google";

/** Retro: Karla for text, the chunky Young Serif for headings. */
const body = Karla({ variable: "--font-body", subsets: ["latin"] });
const heading = Young_Serif({ variable: "--font-heading", subsets: ["latin"], weight: "400" });

export const fontClass = `${body.variable} ${heading.variable}`;
