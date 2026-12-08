import type { Metadata } from "next";
import Navigation from "@/Components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Rheyan John Blanco | Full-Stack Software Engineer",
    template: "%s | Rheyan John Blanco",
  },
  description:
    "Technical Engineering Lead and full-stack engineer — multi-tenant SaaS, ERP, recruitment platforms, cloud infrastructure, and AI-powered business workflows.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
