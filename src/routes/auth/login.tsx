import { createFileRoute } from "@tanstack/react-router";
import Nothing from "@/components/nothing";

export const Route = createFileRoute("/auth/login")({
  component: Nothing,
});
