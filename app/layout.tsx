import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw Readiness Copilot | Elchai Group",
  description: "Evaluate business workflows for safe, high-value AI-agent automation. Designed for Elchai Group AI consulting and operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-[#f3f4f6]">
        {/* Navigation Header */}
        <header className="sticky top-0 z-50 border-b border-white/5 bg-[#030712]/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo / Title */}
              <div className="flex items-center gap-3">
                <Link href="/" className="flex items-center gap-2 group">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 p-[1px] group-hover:opacity-90 transition-opacity">
                    <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#030712] text-sm font-bold text-cyan-400">
                      OC
                    </div>
                  </div>
                  <span className="text-lg font-semibold tracking-tight text-white">
                    OpenClaw <span className="text-cyan-400 font-medium">Readiness</span>
                  </span>
                </Link>
                <span className="hidden md:inline-block h-4 w-[1px] bg-white/10" />
                <span className="hidden md:inline-block text-xs font-mono text-gray-500 uppercase tracking-widest">
                  Elchai Group AI Lab
                </span>
              </div>

              {/* Navigation Links */}
              <nav className="flex items-center gap-6">
                <Link
                  href="/"
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  Overview
                </Link>
                <Link
                  href="/assess"
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:opacity-95 transition-all"
                >
                  Assess Workflow
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/5 bg-[#02050c]/90 py-8 text-center text-xs text-gray-500">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              &copy; {new Date().getFullYear()} Elchai Group. All rights reserved.
            </div>
            <div className="flex gap-6">
              <span className="text-gray-600">Model: Qwen Integration</span>
              <span className="text-gray-600">Workflow: OpenClaw Core</span>
              <span className="text-gray-600">DB: Supabase PostgreSQL</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
