import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "OPC Agent OS",
  description: "One-person-company AI Agent collaboration system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="dark">
      <body>
        <main className="flex">
          <Nav />
          <section className="min-h-screen flex-1 p-6">{children}</section>
        </main>
      </body>
    </html>
  );
}
