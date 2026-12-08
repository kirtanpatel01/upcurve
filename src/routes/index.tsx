import { createFileRoute, Link } from "@tanstack/react-router";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import GoogleAuth from "@/components/google-auth";
import { Dumbbell, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { TodoIcon } from "@/components/icons/todo-icon";
import { getUserFn } from "@/src/server/auth";

export const Route = createFileRoute("/")({
  loader: async () => {
    const user = await getUserFn();
    return { isLoggedIn: !!user };
  },
  component: HomePage,
});

function HomePage() {
  const { isLoggedIn } = Route.useLoaderData();

  const features = [
    {
      title: "Todos",
      desc: "Clean, minimal task management.",
      icon: <TodoIcon size={18} />,
      color: "text-primary",
    },
    {
      title: "Habits",
      desc: "Build streaks and stay consistent.",
      icon: <Flame size={18} />,
      color: "text-orange-500",
    },
    {
      title: "Exercise",
      desc: "Log workouts and track progress.",
      icon: <Dumbbell size={18} />,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <ModeToggle />
      <div className="max-w-3xl w-full space-y-12 text-center z-10">
        <header className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            Upcurve
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Personal growth and productivity, unified. Habit tracking, tasks, and fitness in one minimal interface.
          </p>
        </header>

        <div className="flex flex-col items-center justify-center gap-6">
          {isLoggedIn ? (
            <Link to="/dashboard">
              <Button size="lg" className="cursor-pointer">
                Dashboard
              </Button>
            </Link>
          ) : (
            <div className="space-y-4">
              <GoogleAuth />
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group flex flex-col items-center text-center p-5"
            >
              <div className={cn(feature.color)}>{feature.icon}</div>
              <h3 className="font-bold text-sm text-foreground mb-1">
                {feature.title}
              </h3>
              <p className="text-[11px] text-muted-foreground leading-relaxed px-2">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
