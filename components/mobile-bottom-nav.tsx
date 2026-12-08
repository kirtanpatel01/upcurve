import { Link, useLocation } from "@tanstack/react-router";
import { Brain, Dumbbell, Home, ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileBottomNavUser {
  name: string;
  email: string;
  image?: string | null;
}

const navItems = [
  {
    title: "Todos",
    url: "/todos",
    icon: ListTodo,
  },
  {
    title: "Habits",
    url: "/habits",
    icon: Brain,
  },
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Exercise",
    url: "/exercise",
    icon: Dumbbell,
  },
] as const;

export function MobileBottomNav({ user }: { user: MobileBottomNavUser }) {
  const pathname = useLocation({ select: (location) => location.pathname });

  const initials = (user.name || user.email || "U")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isProfileActive = pathname === "/profile";

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden"
    >
      <div className="grid h-14 grid-cols-5 items-center px-1">
        {navItems.map((item) => {
          const isActive = pathname === item.url;
          return (
            <Link
              key={item.url}
              to={item.url}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 rounded-md py-1 text-[11px] transition-colors",
                isActive
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.title}</span>
            </Link>
          );
        })}

        <Link
          to="/profile"
          aria-label="Profile"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-md py-1 text-[11px] transition-colors",
            isProfileActive
              ? "text-primary font-medium"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {user.image ? (
            <img
              src={user.image}
              alt={user.name}
              referrerPolicy="no-referrer"
              className={cn(
                "h-5 w-5 rounded-full object-cover border",
                isProfileActive ? "border-primary ring-1 ring-primary" : "border-border"
              )}
            />
          ) : (
            <div
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[9px] font-medium text-foreground border",
                isProfileActive ? "border-primary ring-1 ring-primary" : "border-border"
              )}
            >
              {initials}
            </div>
          )}
          <span>Profile</span>
        </Link>
      </div>
    </nav>
  );
}
