import { cacheLife } from "next/cache";

// The year is captured at build time and refreshed daily, instead of being read on every request.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © <CurrentYear /> Abdullah Al Jubayer
        </p>
        <p>Built with Next.js, hosted on Vercel</p>
      </div>
    </footer>
  );
}
