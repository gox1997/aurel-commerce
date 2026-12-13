import { Cormorant_Garamond, DM_Sans } from "next/font/google";

export const aurelDisplay = Cormorant_Garamond({
    subsets: ["latin", "latin-ext"],
    variable: "--font-aurel-display",
    display: "swap",
});

export const aurelSans = DM_Sans({
    subsets: ["latin", "latin-ext"],
    variable: "--font-aurel-sans",
    display: "swap",
});
