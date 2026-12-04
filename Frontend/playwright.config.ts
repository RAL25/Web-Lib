import { defineConfig, devices } from "@playwright/test";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  testDir: "./e2e",

  fullyParallel: false,

  workers: 1,

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: "http://127.0.0.1:4173",

    trace: "on-first-retry",

    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: [
    {
      name: "Backend",

      command: "node --env-file=.env.test --import tsx src/index.ts",

      cwd: path.resolve(__dirname, "../Backend"),

      url: "http://127.0.0.1:3001/api/lib",

      reuseExistingServer: false,

      timeout: 60_000,
    },

    {
      name: "Frontend",

      command: "npm run dev -- --host 127.0.0.1 --port 4173 --strictPort",

      cwd: __dirname,

      url: "http://127.0.0.1:4173/login",

      reuseExistingServer: false,

      timeout: 60_000,
    },
  ],
});
