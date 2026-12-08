import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    viteTsConfigPaths({
      projects: ["./tsconfig.json"],
    }),
    tailwindcss(),
    tanstackStart(),
    nitro(),
    viteReact(),
    {
      name: "bridge-rolldown-to-rollup",
      enforce: "post",
      configResolved(resolvedConfig) {
        for (const env of Object.values(resolvedConfig.environments)) {
          const build = env.build as unknown as Record<string, unknown>;
          if (build?.rolldownOptions) {
            build.rollupOptions = {
              ...(build.rollupOptions as Record<string, unknown> | undefined),
              ...(build.rolldownOptions as Record<string, unknown>),
            };
          }
        }
      },
    },
  ],
});
