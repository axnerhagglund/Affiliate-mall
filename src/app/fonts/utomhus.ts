import { Barlow, Barlow_Condensed, Big_Shoulders } from "next/font/google";

/** Utomhus: Barlow for text, Big Shoulders for headings, Barlow Condensed for labels and figures. */
const body = Barlow({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const heading = Big_Shoulders({ variable: "--font-heading", subsets: ["latin"], axes: ["opsz"] });
const label = Barlow_Condensed({ variable: "--font-mono", subsets: ["latin"], weight: ["500", "600", "700"] });

export const fontClass = `${body.variable} ${heading.variable} ${label.variable}`;
