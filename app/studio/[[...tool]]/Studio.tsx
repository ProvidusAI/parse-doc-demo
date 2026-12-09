"use client";
// The Studio runs in the browser only; its config (and so all of Sanity's editor) stays out of the server bundle.
import { NextStudio } from "next-sanity/studio/client-component";
import config from "@/sanity.config";

export default function Studio() {
  return <NextStudio config={config} />;
}
