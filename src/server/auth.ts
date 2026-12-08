import { createServerFn } from "@tanstack/react-start";
import { getUser } from "@/lib/auth";

export const getUserFn = createServerFn({ method: "GET" }).handler(async () => {
  return getUser();
});
