import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Code Formatter — Auto-format code blocks in Discord",
  description: "A Discord bot that detects unformatted code in messages and replies with properly formatted, syntax-highlighted versions. Perfect for programming communities and coding bootcamps."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d6f1f431-bb53-46ad-9adb-6d577410f5c0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
