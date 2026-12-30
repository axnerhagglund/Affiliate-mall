import { Cormorant_Garamond, Jost } from "next/font/google";

/** Exklusiv: Jost for text and small capitals, Cormorant Garamond for headings, with italics. */
const body = Jost({ variable: "--font-body", subsets: ["latin"] });
const heading = Cormorant_Garamond({ variable: "--font-heading", subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"] });

export const fontClass = `${body.variable} ${heading.variable}`;
