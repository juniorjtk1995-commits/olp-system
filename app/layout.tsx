import type { Metadata } from "next";
import { brandFont } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "OLP System",
  description: "Next.js app with the OLP System design system",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={brandFont.variable}>
      <body>{children}</body>
    </html>
  );
}
