import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel deployment support:
// When running in Vercel or when NITRO_PRESET is specified, use that preset (defaults to vercel on Vercel).
const preset = process.env["NITRO_PRESET"] || (process.env["VERCEL"] ? "vercel" : undefined);

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  ...(preset
    ? {
        nitro: {
          preset,
        },
      }
    : {}),
});
