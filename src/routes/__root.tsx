import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";


import appCss from "../styles.css?url";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--ink)] px-4">
      <div className="max-w-md text-center text-[var(--cream)]">
        <h1 className="font-display text-8xl">404</h1>
        <p className="mt-4 font-condensed uppercase tracking-[0.22em] text-sm text-[var(--cream)]/70">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block bg-[var(--crimson)] text-[var(--cream)] px-6 py-3 font-condensed uppercase tracking-[0.22em] text-xs"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--ink)] px-4 text-[var(--cream)]">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">Something went wrong</h1>
        <p className="mt-3 text-sm text-[var(--cream)]/70">{error instanceof Error ? error.message : String(error)}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 bg-[var(--crimson)] px-6 py-3 font-condensed uppercase tracking-[0.22em] text-xs"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Samresh Kumar - 9 Principles" },
      { name: "description", content: "Samresh Kumar - Writer, entrepreneur and investor. Writer of 9 Principles, a modern guide to clarity, discipline and inner transformation." },
      { property: "og:site_name", content: "Samresh Kumar" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Samresh Kumar - 9 Principles" },
      { name: "twitter:title", content: "Samresh Kumar - 9 Principles" },
      { property: "og:description", content: "Samresh Kumar - Writer, entrepreneur and investor. Writer of 9 Principles, a modern guide to clarity, discipline and inner transformation." },
      { name: "twitter:description", content: "Samresh Kumar - Writer, entrepreneur and investor. Writer of 9 Principles, a modern guide to clarity, discipline and inner transformation." },
      { name: "google-site-verification", content: "ZP8SPwF8-7bv_5U_H_TLddkVVtyvVg4h5OnhyoZIhnQ" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@300;400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteNav />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
