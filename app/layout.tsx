import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Login | Next.js",
  description: "Simple login-only frontend",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
