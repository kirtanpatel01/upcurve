import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/mode-toggle";

interface SiteHeaderUser {
  name: string;
}

export function SiteHeader({ user }: { user: SiteHeaderUser }) {
  const firstName = user.name?.split(" ")[0] || user.name || "there";

  return (
    <header className="bg-background flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) rounded-t-xl">
      <div className="flex w-full items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-1 lg:gap-2">
          <SidebarTrigger className="-ml-1 hidden md:inline-flex" />
          <Separator
            orientation="vertical"
            className="mx-2 hidden md:block data-[orientation=vertical]:h-4"
          />
          <span className="text-sm font-medium truncate">
            Hello, {firstName}
          </span>
        </div>

        <ModeToggle iconOnly />
      </div>
    </header>
  );
}
