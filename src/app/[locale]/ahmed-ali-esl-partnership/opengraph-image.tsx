import { serveArabicOG, serveEnglishOG } from "@/lib/og-template";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Bespoke artistic OG ("Shining Steps" — an eight-step golden staircase
// rising from the sea of Panglao toward a rising sun, one step per
// proficiency level L0–L7). Both locales serve pre-generated PNGs drawn by
// scripts/generate_esl_og.py: Satori cannot reproduce the illustration, and
// it does not support Arabic letter joining.
export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale === "ar") {
    return serveArabicOG("esl");
  }
  return serveEnglishOG("esl-partnership");
}
