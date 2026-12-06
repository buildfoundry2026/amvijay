import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// buildCommand must call Next directly. If it used `npm run build`, OpenNext
// would recurse because package.json build is `opennextjs-cloudflare build`
// (so Cloudflare's default Build command works as-is).
export default {
  ...defineCloudflareConfig({}),
  buildCommand: "npx next build",
};
