import Link from "next/link";
import type { Metadata } from "next";
import { Mascot } from "@/components/mascot/mascot";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `Page not found — ${siteConfig.name}`,
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center">
      <Mascot name="pochi" mood="worried" className="w-40 sm:w-48" />
      <p className="mt-8 font-mono text-xs tracking-widest text-muted-foreground">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
      <Link
        href="/"
        className="mt-8 flex h-12 items-center border border-primary bg-primary px-6 font-mono text-sm text-primary-foreground transition-opacity hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
