import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { AppIcon, AppMedia, Fact, StatusDot } from "@/components/app-bits";
import { statusLabel } from "@/data/apps";
import { cn } from "@/lib/utils";
import { loadApp } from "./-load";

export const Route = createFileRoute("/apps/$slug/")({
  loader: loadApp,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Afifudin` },
          { name: "description", content: loaderData.tagline },
        ]
      : [],
  }),
  component: AppPage,
});

function AppPage() {
  const app = Route.useLoaderData();

  return (
    <article className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <Link
        to="/"
        hash="apps"
        className="text-muted-foreground hover:text-brand inline-flex items-center gap-1 py-5 text-sm transition-colors"
      >
        <ArrowLeftIcon className="size-3.5" /> All apps
      </Link>

      <div
        className={cn(
          "panel grid overflow-hidden",
          app.media?.phone ? "sm:grid-cols-[1fr_320px]" : "lg:grid-cols-2",
        )}
      >
        <header className="rise flex flex-col p-5 sm:p-8">
          <AppIcon app={app} className="size-16 text-[4rem]" />
          <p className="eyebrow mt-6">
            {app.platform} · {app.year}
          </p>
          <h1 className="mt-2 font-serif text-5xl leading-none tracking-tight sm:text-6xl">
            {app.name}
          </h1>
          <p className="text-muted-foreground mt-3 text-lg">{app.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {app.primary && (
              <ActionLink href={app.primary.href} primary>
                {app.primary.label}
              </ActionLink>
            )}
            {app.links.map((link) => (
              <ActionLink key={link.href} href={link.href}>
                {link.label}
              </ActionLink>
            ))}
          </div>
          <div className="mt-auto pt-8">
            <dl className="border-line grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-6 border-t pt-4">
              <Fact label="Platform">{app.platform.split(",")[0]}</Fact>
              <Fact label="Status">
                <StatusDot status={app.status} />
                {statusLabel[app.status]}
              </Fact>
              <Fact label="Year" className="text-right">
                {app.year}
              </Fact>
            </dl>
          </div>
        </header>
        {app.media && (
          <div
            style={{ backgroundColor: app.tint }}
            className={cn(
              "overflow-hidden",
              app.media.phone
                ? "max-h-[420px] px-8 pt-10"
                : "grid place-items-center p-5 sm:p-8",
            )}
          >
            <AppMedia
              media={app.media}
              className={app.media.phone ? "w-60" : undefined}
            />
          </div>
        )}
      </div>

      <div className="grid gap-x-12 gap-y-8 pt-12 lg:grid-cols-[1fr_340px]">
        <section>
          <p className="eyebrow">About</p>
          <div className="mt-3 max-w-xl space-y-4 text-lg text-pretty">
            {app.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {app.features.length > 0 && (
          <section>
            <p className="eyebrow">What it does</p>
            <ul className="panel divide-line mt-3 divide-y text-sm">
              {app.features.map((f, i) => (
                <li key={f} className="flex gap-3 px-[17px] py-3">
                  <span className="text-brand font-mono text-xs leading-5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {app.privacy && (
        <nav className="border-line text-muted-foreground mt-12 flex gap-6 border-t pt-6 text-sm">
          <Link
            to="/apps/$slug/privacy"
            params={{ slug: app.slug }}
            className="hover:text-brand transition-colors"
          >
            Privacy policy
          </Link>
          <Link
            to="/apps/$slug/support"
            params={{ slug: app.slug }}
            className="hover:text-brand transition-colors"
          >
            Support
          </Link>
        </nav>
      )}
    </article>
  );
}

function ActionLink({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn("btn", primary ? "btn-primary" : "btn-ghost")}
    >
      {children}
      <ArrowUpRightIcon className="size-3.5" />
    </a>
  );
}
