import type { MetadataRoute } from "next";
import { articlePath, articlesIn, getArticles, topicPath, topics } from "@/lib/articles";
import { publishedCaseStudies } from "@/lib/content";
import { expertise } from "@/lib/expertise";
import { italianCaseStudyPaths } from "@/lib/case-studies-it";
import { fattoAddress, fattoPaths } from "@/lib/fatto";
import { playableGames, playPath } from "@/lib/play";
import { absoluteUrl, caseStudyPath } from "@/lib/schema";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absoluteUrl("/"), lastModified, priority: 1 },
    // The Italian Fatto! page has its own address, so only the English one is listed here.
    {
      url: absoluteUrl(fattoPaths.en),
      lastModified,
      priority: 1,
      alternates: { languages: { en: absoluteUrl(fattoPaths.en), it: fattoAddress.it } },
    },
    { url: absoluteUrl("/consumer-psychology"), lastModified, priority: 1 },
    ...expertise.map((e) => ({ url: absoluteUrl(e.path), lastModified, priority: 0.9 })),
    { url: absoluteUrl("/work"), lastModified, priority: 0.9 },
    ...publishedCaseStudies.flatMap((c) => {
      const en = absoluteUrl(caseStudyPath(c.slug));
      const it = italianCaseStudyPaths[c.slug] ? absoluteUrl(italianCaseStudyPaths[c.slug]) : undefined;
      if (!it) return [{ url: en, lastModified, priority: 0.8 }];
      const alternates = { languages: { en, it } };
      return [
        { url: en, lastModified, priority: 0.8, alternates },
        { url: it, lastModified, priority: 0.8, alternates },
      ];
    }),
    { url: absoluteUrl("/play"), lastModified, priority: 0.9 },
    ...playableGames().map((g) => ({ url: absoluteUrl(playPath(g.slug)), lastModified, priority: 0.8 })),
    { url: absoluteUrl("/insights"), lastModified, priority: 0.9 },
    ...topics
      .filter((t) => articlesIn(t.slug).length > 0)
      .map((t) => ({ url: absoluteUrl(topicPath(t.slug)), lastModified, priority: 0.7 })),
    ...getArticles().map((a) => ({
      url: absoluteUrl(articlePath(a.slug)),
      lastModified: new Date(`${a.updated ?? a.date}T00:00:00Z`),
      priority: 0.8,
    })),
    { url: absoluteUrl("/llms.txt"), lastModified, priority: 0.5 },
    { url: absoluteUrl("/llms-full.txt"), lastModified, priority: 0.5 },
  ];
}
