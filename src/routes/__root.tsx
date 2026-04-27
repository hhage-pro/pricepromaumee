import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { LayoutGroup, motion, useScroll, useSpring } from "framer-motion";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Price Pro Maumee | Quality Pre-Owned Vehicles in Maumee, OH" },
      { name: "description", content: "Quality pre-owned vehicles at Price Pro Maumee. No-haggle pricing, every imperfection documented, and a handshake you can trust." },
      { name: "author", content: "Price Pro Maumee" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Price Pro Maumee | Maumee, OH" },
      { name: "twitter:title", content: "Price Pro Maumee | Maumee, OH" },
      { property: "og:description", content: "Pre-owned vehicles with transparent pricing and an effortless buying experience." },
      { name: "twitter:description", content: "Pre-owned vehicles with transparent pricing and an effortless buying experience." },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        src: "https://elfsightcdn.com/platform.js",
        async: true,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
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

/**
 * A thin red progress bar pinned to the top of the viewport. Fills left →
 * right as the user scrolls, with spring smoothing so it doesn't feel jittery.
 */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-pricepro-red origin-left z-[100] pointer-events-none"
    />
  );
}

function RootComponent() {
  return (
    <LayoutGroup>
      <ScrollProgress />
      <Outlet />
    </LayoutGroup>
  );
}
