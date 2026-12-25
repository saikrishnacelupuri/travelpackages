import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Pages read the database on each visit, so no page cache is needed.
export default defineCloudflareConfig();
