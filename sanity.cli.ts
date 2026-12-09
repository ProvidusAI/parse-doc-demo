// For the `sanity` command line (sign in, run scripts/import-blog.ts).
import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./sanity/env";

export default defineCliConfig({ api: { projectId, dataset } });
