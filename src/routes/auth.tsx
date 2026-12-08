import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ModeToggle } from "@/components/mode-toggle";

export const Route = createFileRoute("/auth")({
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div>
      <ModeToggle />
      <Outlet />
    </div>
  );
}
