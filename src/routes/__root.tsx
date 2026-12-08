import type { ReactNode } from "react";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Agentation } from "agentation";
import { ThemeProvider } from "@/components/theme-provider";
import NetworkStatus from "@/components/network-status";
import Nothing from "@/components/nothing";
import appCss from "../styles/globals.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Upcurve" },
      {
        name: "description",
        content:
          "Upcurve provides minimal UI to manage and monitor your progress.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: Nothing,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors />
          <NetworkStatus />
          {import.meta.env.DEV && <Agentation />}
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
