import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProjectBridge — Industry & Academic Portal",
  description:
    "Connect companies, professors, and students in one sleek midnight-black collaborative network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0c0c0c] text-white selection:bg-[#ff6b2c]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
