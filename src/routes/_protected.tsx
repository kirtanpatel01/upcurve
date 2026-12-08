import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import AppSidebar from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/site-header";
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
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="h-[calc(100vh-4rem)]">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
