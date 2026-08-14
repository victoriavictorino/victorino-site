import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://victorino.adv.br";
  return [
    { url: base, priority: 1 },
    { url: `${base}/atuacao`, priority: 0.9 },
    { url: `${base}/sobre`, priority: 0.7 },
    { url: `${base}/contato`, priority: 0.8 },
  ];
}
