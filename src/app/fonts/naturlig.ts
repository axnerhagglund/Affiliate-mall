import { Inter, Lora } from "next/font/google";

/** Naturlig: Inter for text, Lora for headings. */
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const heading = Lora({ variable: "--font-heading", subsets: ["latin"] });

export const fontClass = `${body.variable} ${heading.variable}`;
