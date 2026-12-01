import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon, MoonIcon, SunIcon } from "lucide-react";
import { AlphaMark } from "@/components/logo";

const elsewhere = [
  { label: "GitHub", href: "https://github.com/afifvdin" },
  { label: "X", href: "https://x.com/afifvdin" },
];

export function Navbar() {
  return (
    <header className="border-line border-b">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="group">
          <span className="flex items-center gap-2 font-serif text-[26px] leading-none tracking-tight">
            <AlphaMark className="text-brand h-[18px] w-auto transition-transform duration-300 group-hover:-rotate-12" />
            Afifudin
          </span>
          <span className="eyebrow mt-1.5 block text-[10px] whitespace-nowrap">
            afifvdin.com / apps
          </span>
        </Link>
        <div className="flex items-center gap-1.5">
          {elsewhere.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={i === 0 ? "btn btn-soft" : "btn hover:bg-foreground/5"}
            >
              {link.label}
              <ArrowUpRightIcon className="size-3.5 opacity-60" />
            </a>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

// The icon follows the data-theme attribute through CSS, so the server and
// the client render the same markup whatever theme is saved.
function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      onClick={() => {
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {}
      }}
      className="btn border-line hover:border-foreground/30 cursor-pointer border px-2.5"
    >
      <MoonIcon className="size-4 dark:hidden" />
      <SunIcon className="hidden size-4 dark:block" />
    </button>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="border-line flex flex-wrap items-center justify-between gap-2 border-t py-9 font-mono text-xs">
        <p>
          <span className="uppercase">Afifudin</span>
          <span className="text-muted-foreground">
            {" "}
            / © {new Date().getFullYear()} Muhammad Afifudin Abdullah
          </span>
        </p>
        <a
          href="mailto:hi@afifvdin.com"
          className="text-muted-foreground hover:text-brand transition-colors"
        >
          hi@afifvdin.com
        </a>
      </div>
    </footer>
  );
}
