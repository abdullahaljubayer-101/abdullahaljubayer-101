import Link from "next/link";

const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-[15px] font-semibold tracking-tight">
          Abdullah Al Jubayer
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-5 text-sm text-muted sm:gap-7">
            {nav.map((item) => (
              <li key={item.href} className={item.href === "#experience" ? "hidden sm:block" : undefined}>
                <a href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
