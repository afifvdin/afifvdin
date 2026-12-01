import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import { AppIcon } from "@/components/app-bits";
import type { App } from "@/data/apps";

export function AppDoc({
  app,
  title,
  children,
}: {
  app: App;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-2xl px-4 pb-16 sm:px-6">
      <Link
        to="/apps/$slug"
        params={{ slug: app.slug }}
        className="text-muted-foreground hover:text-brand inline-flex items-center gap-1 py-6 text-sm transition-colors"
      >
        <ArrowLeftIcon className="size-3.5" /> {app.name}
      </Link>
      <header className="border-line flex items-center gap-4 border-b pb-6">
        <AppIcon app={app} className="size-12 text-[3rem]" />
        <div>
          <p className="eyebrow">{app.name}</p>
          <h1 className="mt-1 font-serif text-4xl leading-none tracking-tight">
            {title}
          </h1>
        </div>
      </header>
      <div className="mt-8 space-y-4 text-pretty">{children}</div>
    </article>
  );
}
