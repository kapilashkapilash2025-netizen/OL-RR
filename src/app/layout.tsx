import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OLSync Nova — Sri Lanka G.C.E. O/L Result Reporting",
  description:
    "Official-source-first O/L result release monitoring, private result collection and unofficial PDF report generation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
