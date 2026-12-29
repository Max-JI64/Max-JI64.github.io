import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://max-ji64.github.io",
  output: "static",
  redirects: {
    "/experiences/ai-top-100-campus-finalist/": "/projects/ai-top-100-campus-finalist/",
    "/experiences/ai-top-100-campus-finalist/prompts/planning/": "/projects/ai-top-100-campus-finalist/prompts/planning/",
    "/experiences/ai-top-100-campus-finalist/prompts/execution/": "/projects/ai-top-100-campus-finalist/prompts/execution/",
  },
});
