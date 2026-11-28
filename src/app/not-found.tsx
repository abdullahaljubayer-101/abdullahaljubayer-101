import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="mt-3 text-ink-soft">The link might be old, or there might be a typo in the address.</p>
      <Link href="/" className="link mt-8 w-fit text-sm">
        Back to the home page
      </Link>
    </main>
  );
}
