import type { ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { LinksFunction } from "react-router";
import geist from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import "./styles/app.css";

export const links: LinksFunction = () => [
  { rel: "preload", href: geist, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
];

// Runs before the page draws, so a remembered theme never flashes the other one.
const applyTheme = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch{}`;

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* oxlint-disable-next-line react/no-danger -- a constant, allowed by hash in the CSP */}
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
        <Meta />
        <Links />
      </head>
      <body>
        <a href="#main" className="button absolute top-2 left-2 z-10 not-focus:sr-only">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className="page py-24">
      <title>{missing ? "Page not found" : "Something went wrong"}</title>
      <h1 className="title-1">{missing ? "This page does not exist" : "Something went wrong"}</h1>
      <p className="mt-6">
        <a className="link" href="/">
          Go to the home page
        </a>
      </p>
    </div>
  );
}
