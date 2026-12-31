import localFont from "next/font/local";

/** The rounded display font of every Fatto! page. */
export const fredoka = localFont({
  src: [{ path: "../../app/fonts/fredoka-latin.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-fredoka",
  display: "swap",
});
