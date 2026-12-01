import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { type App, type AppStatus, statusLabel } from "@/data/apps";
import { cn } from "@/lib/utils";

export function AppIcon({ app, className }: { app: App; className?: string }) {
  if (app.icon) {
    return (
      <img
        src={app.icon}
        alt=""
        className={cn(
          "aspect-square shrink-0 rounded-[22%] shadow-sm ring-1 ring-black/5",
          className,
        )}
      />
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        "grid aspect-square shrink-0 place-items-center rounded-[22%] bg-white font-serif text-neutral-800 shadow-sm ring-1 ring-black/5",
        className,
      )}
    >
      <span className="text-[0.45em]">{app.name.slice(0, 1)}</span>
    </div>
  );
}

const statusTone: Record<AppStatus, string> = {
  live: "bg-emerald-500",
  soon: "bg-amber-500",
  building: "bg-sky-500",
  "open-source": "bg-stone-400",
  personal: "bg-violet-400",
};

export function StatusDot({ status }: { status: AppStatus }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mr-1.5 inline-block size-1.5 rounded-full align-middle",
        statusTone[status],
      )}
    />
  );
}

// Label over value, the way a spec sheet lists things
export function Fact({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="eyebrow text-[10px]">{label}</dt>
      <dd className="mt-1 truncate text-sm font-medium whitespace-nowrap">{children}</dd>
    </div>
  );
}

// SSR'd <video autoPlay> doesn't always start after hydration, so kick it
export function AutoVideo(props: React.ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);
  return <video ref={ref} autoPlay loop muted playsInline {...props} />;
}

export function AppMedia({
  media,
  className,
}: {
  media: NonNullable<App["media"]>;
  className?: string;
}) {
  // Phone media has the iPhone frame and the app's tint baked in.
  const look = media.phone
    ? "mx-auto w-52"
    : "w-full rounded-[4px] bg-black/10 shadow-[0_10px_28px_-14px_rgb(20_30_60/0.45)]";
  if (media.type === "video") {
    return (
      <AutoVideo
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        className={cn(look, className)}
      />
    );
  }
  return (
    <img src={media.src} alt={media.alt} className={cn(look, className)} />
  );
}

export function AppCard({ app, featured }: { app: App; featured?: boolean }) {
  return (
    <Link
      to="/apps/$slug"
      params={{ slug: app.slug }}
      className={cn(
        "panel group hover:border-foreground/30 flex h-full overflow-hidden transition-colors",
        featured ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      {app.media && (
        <div
          style={{ backgroundColor: app.tint }}
          className={cn(
            "relative overflow-hidden",
            featured ? "sm:order-2 sm:w-[46%]" : "",
            app.media.phone
              ? "h-64 px-6 pt-7"
              : "grid place-items-center p-5 sm:p-6",
          )}
        >
          <AppMedia
            media={app.media}
            className="transition-transform duration-500 ease-out group-hover:-translate-y-1"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-[17px]">
        <div className="flex items-start justify-between gap-3">
          <p className="eyebrow pt-1 tracking-normal normal-case">
            {app.platform}
          </p>
          <AppIcon app={app} className="size-8 text-[2rem]" />
        </div>

        <h3 className="mt-1 text-lg leading-snug font-medium">{app.name}</h3>
        <p
          className={cn(
            "mt-1 font-serif leading-[1.05] tracking-tight",
            featured ? "text-[34px] sm:text-[40px]" : "text-[30px]",
          )}
        >
          {app.tagline}
        </p>

        <div className="mt-auto pt-5">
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
        <p className="text-brand mt-4 text-sm font-medium">
          View app
          <span
            aria-hidden
            className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
