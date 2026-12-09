// The Sanity Studio, where the team writes blog posts. It runs inside this site at /studio (app/studio).
import { table } from "@sanity/table";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schema";

export default defineConfig({
  name: "providus",
  title: "ProvidusAI blog",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool(), table()],
  schema: { types: schemaTypes },
});
