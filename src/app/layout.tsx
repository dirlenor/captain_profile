import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "6CAT STUDIO",
  description: "Converted Webflow template running in Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="w-mod-js w-mod-ix w-mod-ix3">
      <head>
        <link rel="stylesheet" href="/olivia-assets/olivia-dia.webflow.shared.e45719dc3.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
