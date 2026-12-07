import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// buildCommand must call Next directly. If it used `npm run build`, OpenNext
// would recurse because package.json build is `opennextjs-cloudflare build`
// (so Cloudflare's default Build command works as-is).
export default {
  // Every route is prerendered. Serve the build output instead of re-rendering per
  // request, which exceeds the Worker CPU limit (error 1102). No revalidation.
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
    enableCacheInterception: true,
  }),
  buildCommand: "npx next build",
};
