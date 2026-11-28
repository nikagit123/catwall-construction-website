import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    server: {
      deps: {
        inline: [/next-auth/, /@auth/],
      },
    },
  },
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "./src") },
      { find: "next/server", replacement: path.resolve(__dirname, "./node_modules/next/server.js") },
    ],
  },
});
