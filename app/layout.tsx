import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumiere Skin",
  description: "A calm skincare routine and ingredient intelligence prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
