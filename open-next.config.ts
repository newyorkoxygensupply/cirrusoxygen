import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import cache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: cache,
  // Serve prerendered pages straight from the cache instead of booting the
  // whole Next server for each one. Without this, bursts of crawler traffic
  // ran past the Worker CPU limit and real pages answered 500/503.
  enableCacheInterception: true,
});
