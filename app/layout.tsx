import type { Metadata } from "next";
import "../styles.css";

export const metadata: Metadata = {
  title: "Winter Guardian | Community readiness",
  description:
    "A human-supervised coordinator assistant demo for thoughtful pre-storm check-ins.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
