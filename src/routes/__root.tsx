import {
  HeadContent,
  Link,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import appCss from "../styles.css?url";
import type { QueryClient } from "@tanstack/react-query";
import { Footer, Navbar } from "./_components/navbar";

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Afifudin",
      },
      {
        name: "description",
        content:
          "Afifudin is a software engineer who builds apps for iPhone and the web.",
      },
      { name: "theme-color", content: "#fafafa" },
      { property: "og:title", content: "Afifudin" },
      {
        property: "og:description",
        content: "Software engineer building apps for iPhone and the web.",
      },
      { property: "og:image", content: "https://afifvdin.com/og.jpg" },
      { property: "og:url", content: "https://afifvdin.com" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.json" },
    ],
  }),

  shellComponent: RootDocument,
  notFoundComponent: () => (
    <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">
        Page not found
      </h1>
      <Link to="/" className="btn btn-soft mt-6">
        Back to all apps
      </Link>
    </div>
  ),
});

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}})()`;

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before paint so the saved theme never flashes the other one */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static string
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <HeadContent />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-[calc(100dvh-8rem)]">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}
