import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import AppSidebar from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/site-header";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { getUserFn } from "@/src/server/auth";

export const Route = createFileRoute("/_protected")({
  beforeLoad: async () => {
    const user = await getUserFn();
    if (!user) {
      throw redirect({ to: "/auth/login" });
    }
    return { user };
  },
  headers: () => ({
    "Cache-Control": "private, no-store",
  }),
  component: ProtectedLayout,
});

function ProtectedLayout() {
  const { user } = Route.useRouteContext();

  return (
    <SidebarProvider>
      <div className="hidden md:block">
        <AppSidebar />
      </div>
      <SidebarInset>
        <SiteHeader user={user} />
        <div className="h-[calc(100vh-4rem)] pb-16 md:pb-0">
          <Outlet />
        </div>
      </SidebarInset>
      <MobileBottomNav user={user} />
    </SidebarProvider>
  );
}
