import { ImageResponse } from "next/og";
import { ogTemplate, loadAssets, fontsFromAssets, serveArabicOG } from "@/lib/og-template";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// English copy rendered at request time via Satori. Arabic uses the
// pre-generated PNG (see scripts/generate_arabic_og.py — Satori does
// not support Arabic letter joining).
const COPY = {
  kicker: "English Language Partnership",
  title: "ESL Class Partnership at PCLICK, Inc.",
  subtitle:
    "Supplementary English instruction at PCLICK, Inc., Panglao, Bohol, with Ahmed Ali as Academic Partner through the Shining Steps Academic System.",
  badge: "Agreement Signed",
  footer: "phronesis-studio.com/en/esl-partnership",
};

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Serve pre-generated Arabic OG (Satori doesn't support Arabic letter joining)
  if (locale === "ar") {
    return serveArabicOG("esl");
  }

  const assets = await loadAssets();

  return new ImageResponse(
    ogTemplate({
      kicker: COPY.kicker,
      title: COPY.title,
      subtitle: COPY.subtitle,
      badge: COPY.badge,
      footer: COPY.footer,
      eagle: assets.eagle,
    }),
    {
      ...size,
      fonts: fontsFromAssets(assets),
    }
  );
}
