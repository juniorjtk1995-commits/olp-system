import { IBM_Plex_Sans_Thai } from "next/font/google";

export const brandFont = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "600", "700"],
});
