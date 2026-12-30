import { IBM_Plex_Sans, Inter } from "next/font/google";

// Brand typography (Covantum Brand Guidelines v1.0):
// - IBM Plex Sans: headlines, titles, section labels, numbers (Medium / SemiBold / Bold)
// - Inter: body copy (Light / Regular / Medium)
// Loaded from the home page only, so other routes keep their current fonts.
export const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});
