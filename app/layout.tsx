import type { Metadata } from "next";
import { env } from "@/lib/env";
import { aurelDisplay, aurelSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: env.siteUrl,
  title: {
    default: "AUREL — Jewellery, thoughtfully selected",
    template: "%s | AUREL",
  },
  description:
    "Discover AUREL: a considered edit of sculptural forms and everyday jewellery essentials.",
  applicationName: "AUREL",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${aurelDisplay.variable} ${aurelSans.variable} min-h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
