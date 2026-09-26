import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AfterCare Finance — Agentic AI & RAG Financial Continuity Platform',
  description:
    'A privacy-first, agentic AI-powered financial continuity and post-life orchestration platform combining financial relationship graphs, RAG, and human-authorized workflows.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-emerald-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
