import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { MouseProvider } from "@/components/anim";
import { EslPartnershipPageContent } from "@/components/sections/EslPartnershipPageContent";

export const runtime = "nodejs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAR = locale === "ar";
  const t = await getTranslations({ locale, namespace: "esl" });
  const title = `${t("title")}`;
  const description = t("intro");

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://phronesis-studio.com/${locale}/ahmed-ali-esl-partnership`,
      siteName: "Studio of Phronesis",
      locale: isAR ? "ar_AR" : "en_US",
    },
    alternates: {
      canonical: `/${locale}/ahmed-ali-esl-partnership`,
      languages: { en: "/en/ahmed-ali-esl-partnership", ar: "/ar/ahmed-ali-esl-partnership" },
    },
  };
}

export default function EslPartnershipPage() {
  return (
    <MouseProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Nav />
        <main className="flex-1">
          <EslPartnershipPageContent />
        </main>
        <Footer />
      </div>
    </MouseProvider>
  );
}
