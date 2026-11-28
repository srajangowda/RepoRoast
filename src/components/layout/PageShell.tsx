import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export interface PageShellProps {
  children: React.ReactNode;
  demoMode?: boolean;
}

export function PageShell({ children, demoMode = false }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar demoMode={demoMode} />
      <main className="w-full pt-20 bg-surface flex-1">{children}</main>
      <Footer />
    </div>
  );
}
