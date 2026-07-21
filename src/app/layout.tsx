import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub City",
  description:
    "Turn your GitHub history into a living, explorable isometric city.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
