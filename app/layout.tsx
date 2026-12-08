import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dreambox — Stories worth staying for",
  description: "Discover films, series, documentaries and more on Dreambox."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
