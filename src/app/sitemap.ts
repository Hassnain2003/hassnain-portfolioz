import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { studies } from "@/data/case-studies";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/resume",
    "/projects/kube-triage/replay",
    ...Object.keys(studies).map((s) => "/projects/" + s),
  ].map((path) => ({ url: site.url + path }));
}
