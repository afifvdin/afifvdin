import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRightIcon } from "lucide-react";
import { useState } from "react";
import { AppCard } from "@/components/app-bits";
import { type App, apps, archive } from "@/data/apps";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Home,
});

const filters: { key: string; label: string; match: (app: App) => boolean }[] =
  [
    { key: "all", label: "All apps", match: () => true },
    { key: "iphone", label: "iPhone", match: (a) => a.platform === "iPhone" },
    { key: "mac", label: "Mac", match: (a) => a.platform.includes("macOS") },
    {
      key: "open-source",
      label: "Open source",
      match: (a) => a.status === "open-source",
    },
  ];

function Home() {
  const [active, setActive] = useState("all");
  const filter = filters.find((f) => f.key === active) ?? filters[0];
  const shown = apps.filter(filter.match);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="border-line flex flex-col gap-6 border-b py-8 sm:flex-row sm:items-stretch sm:gap-7 sm:py-10">
        <div className="rise sm:border-line flex items-end gap-3 sm:block sm:border-r sm:pr-7">
          <strong className="text-brand block text-[88px] leading-[0.82] font-bold tracking-[-0.07em] tabular-nums sm:text-[112px]">
            {String(apps.length + archive.length).padStart(2, "0")}
          </strong>
          <span className="eyebrow block pb-1 sm:mt-4 sm:pb-0">
            Things made
          </span>
        </div>
        <div className="rise" style={{ "--i": 1 } as React.CSSProperties}>
          <p className="eyebrow">Software engineer</p>
          <h1 className="mt-2 font-serif text-[44px] leading-[1.03] tracking-tight text-balance sm:text-[56px]">
            Hi, I'm <em className="text-brand">Afifudin.</em>
          </h1>
          <p className="text-muted-foreground mt-3 max-w-md text-pretty">
            I'm a software engineer, and I love building things. Lately that
            means apps for iPhone and the web. Here's what I've made so far.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#apps" className="btn btn-primary">
              See my apps
            </a>
            <a href="mailto:hi@afifvdin.com" className="btn btn-ghost">
              Say hi
            </a>
          </div>
        </div>
      </section>

      <div
        className="rise grid grid-cols-2 gap-2 py-5 sm:grid-cols-4"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={active === f.key}
            onClick={() => {
              setActive(f.key);
              document
                .getElementById("apps")
                ?.scrollIntoView({ block: "nearest" });
            }}
            className={cn(
              "panel flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-left text-sm transition-colors",
              active === f.key
                ? "border-brand bg-brand-soft"
                : "hover:border-foreground/30",
            )}
          >
            {f.label}
            <b className="text-brand text-xl font-bold tracking-tight tabular-nums">
              {apps.filter(f.match).length}
            </b>
          </button>
        ))}
      </div>

      <section id="apps" className="pt-5">
        <p className="eyebrow">Made. Shipped. Shared.</p>
        <div className="mt-3 mb-4 flex items-center gap-3">
          <h2 className="font-serif text-[28px] leading-none tracking-tight">
            {filter.label}
          </h2>
          <span className="border-line rounded-[3px] border px-1.5 py-0.5 font-mono text-[11px]">
            {shown.length}
          </span>
          {active !== "all" && (
            <button
              type="button"
              onClick={() => setActive("all")}
              className="text-muted-foreground hover:text-brand ml-auto cursor-pointer text-sm transition-colors"
            >
              Reset filter ↺
            </button>
          )}
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {shown.map((app, i) => {
            // An odd count leaves a gap, so the first card takes the full row
            const featured = i === 0 && shown.length % 2 === 1;
            return (
              <li key={app.slug} className={cn(featured && "sm:col-span-2")}>
                <AppCard app={app} featured={featured} />
              </li>
            );
          })}
        </ul>
      </section>

      <section id="earlier" className="py-16">
        <p className="eyebrow">Archive</p>
        <div className="mt-3 flex items-center gap-3">
          <h2 className="font-serif text-[28px] leading-none tracking-tight">
            Earlier work
          </h2>
          <span className="border-line rounded-[3px] border px-1.5 py-0.5 font-mono text-[11px]">
            {archive.length}
          </span>
        </div>
        <ul className="panel divide-line mt-4 divide-y">
          {archive.map((item) => {
            const body = (
              <>
                <span className="text-muted-foreground w-10 shrink-0 pt-0.5 font-mono text-xs">
                  {item.year}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{item.name}</span>
                  <span className="text-muted-foreground block text-sm">
                    {item.description}
                  </span>
                </span>
                {item.url && (
                  <ArrowUpRightIcon className="text-muted-foreground group-hover:text-brand mt-1 size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </>
            );
            const row = "flex items-start gap-4 px-[17px] py-3.5";
            return (
              <li key={item.name}>
                {item.url ? (
                  <a
                    href={item.url}
                    target={item.url.startsWith("/") ? undefined : "_blank"}
                    rel="noreferrer"
                    className={cn(
                      row,
                      "group hover:bg-foreground/[0.03] transition-colors",
                    )}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={row}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
