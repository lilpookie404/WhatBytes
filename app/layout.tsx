import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whatbytes | Everyday essentials",
  description: "Shop considered essentials for work, home, and everyday life.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
