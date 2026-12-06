import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Dummy cache is fine for this mostly-static portfolio.
// Add R2 incremental cache later if you need ISR/on-demand revalidation.
export default defineCloudflareConfig({});
