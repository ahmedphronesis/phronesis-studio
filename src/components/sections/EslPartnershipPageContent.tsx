"use client";

import { useTranslations, useLocale } from "next-intl";
import { Reveal, FadeUp } from "../anim";

/**
 * EslPartnershipPageContent — the dedicated ESL Class Partnership page.
 *
 * This partnership is a SEPARATE engagement from the teacher-training
 * program (From Routine to Learning Design) documented on /engagements.
 * Per the site owner, the two must never be merged: this page documents
 * the ESL Class Partnership at PCLICK, Inc. only, with a cross-link to
 * the training case study at the bottom.
 */
export function EslPartnershipPageContent() {
  const t = useTranslations("esl");
  const tw = useTranslations("work");
  const locale = useLocale();
  const isAR = locale === "ar";

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 30% 30%, rgba(180, 141, 60, 0.06), transparent 70%)" }}
      />

      <div className="relative w-full px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-8 md:pb-12">
        <Reveal>
          <div className={`flex items-center gap-4 mb-8 ${isAR ? "flex-row-reverse" : ""}`}>
            <span className="h-px w-12 bg-gold/60" />
            <span className="eyebrow">{t("eyebrow")}</span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="display text-ink leading-[1.05] mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontFamily: isAR ? "var(--font-amiri)" : "var(--font-cormorant)" }}>
            {t("title")}
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className={`body-serif text-base md:text-lg text-ink-soft leading-relaxed max-w-4xl ${isAR ? "text-right" : ""}`} dir={isAR ? "rtl" : "ltr"}>
            {t("intro")}
          </p>
        </Reveal>
      </div>

      <div className="relative w-full px-6 md:px-12 lg:px-20 pb-12 md:pb-16">
        {/* Partnership details card — gold accents, matching the Work page
            ESL section so both renderings of the partnership read as one. */}
        <FadeUp delay={0.1}>
          <div className={`p-6 md:p-8 rounded-2xl bg-gold/5 border border-gold/30 ${isAR ? "text-right" : ""}`} dir={isAR ? "rtl" : "ltr"}>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-mono mb-5">{t("detailsLabel")}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-1.5">
                <h4 className="display text-ink text-xl md:text-2xl" style={{ fontFamily: isAR ? "var(--font-amiri)" : "var(--font-cormorant)" }}>
                  {tw("engagementsInstitution")}
                </h4>
                <p className="body-serif text-sm text-ink-dim mt-1">{tw("engagementsLocation")}</p>
                <p className="body-serif text-sm text-ink-dim">{tw("engagementsPrincipal")}</p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink-dim font-mono mb-1">{t("roleLabel")}</p>
                <p className="body-serif text-sm md:text-base text-ink-soft">{t("role")}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink-dim font-mono mb-1 mt-4">{t("statusLabel")}</p>
                <p className="body-serif text-sm text-teal font-medium">{t("status")}</p>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Body 1 — the partnership */}
        <FadeUp delay={0.15}>
          <div className={`mt-8 md:mt-10 ${isAR ? "text-right" : ""}`} dir={isAR ? "rtl" : "ltr"}>
            <h3 className="display text-ink text-2xl md:text-3xl mb-4" style={{ fontFamily: isAR ? "var(--font-amiri)" : "var(--font-cormorant)" }}>
              {t("body1Title")}
            </h3>
            <p className="body-serif text-sm md:text-base text-ink-soft leading-relaxed max-w-4xl">
              {t("body1")}
            </p>
          </div>
        </FadeUp>

        {/* Body 2 — the Shining Steps Academic System */}
        <FadeUp delay={0.2}>
          <div className={`mt-8 md:mt-10 ${isAR ? "text-right" : ""}`} dir={isAR ? "rtl" : "ltr"}>
            <h3 className="display text-ink text-2xl md:text-3xl mb-4" style={{ fontFamily: isAR ? "var(--font-amiri)" : "var(--font-cormorant)" }}>
              {t("body2Title")}
            </h3>
            <p className="body-serif text-sm md:text-base text-ink-soft leading-relaxed max-w-4xl">
              {t("body2")}
            </p>
          </div>
        </FadeUp>

        {/* Related engagement — cross-link to the teacher-training case study */}
        <FadeUp delay={0.25}>
          <div className={`mt-10 p-6 md:p-8 rounded-2xl bg-teal/5 border border-teal/20 ${isAR ? "text-right" : ""}`} dir={isAR ? "rtl" : "ltr"}>
            <p className="text-[10px] uppercase tracking-[0.2em] text-teal font-mono mb-3">{t("relatedTitle")}</p>
            <p className="body-serif text-sm md:text-base text-ink-soft leading-relaxed">{t("related")}</p>
            <a
              href={`/${locale}/engagements`}
              className={`inline-flex items-center gap-2 mt-4 text-sm text-teal hover:text-teal-bright transition-colors font-medium ${isAR ? "flex-row-reverse" : ""}`}
            >
              <span className="link-underline">{t("relatedCta")}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isAR ? "scaleX(-1)" : undefined }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </FadeUp>

        {/* CTA */}
        <FadeUp delay={0.35}>
          <div className={`mt-10 p-6 md:p-8 rounded-2xl border border-gold/30 bg-gold/5 ${isAR ? "text-right" : ""}`} dir={isAR ? "rtl" : "ltr"}>
            <p className="body-serif text-sm md:text-base text-ink-soft leading-relaxed">{t("cta")}</p>
            <a
              href="mailto:ahmed@phronesis-studio.com"
              className={`inline-flex items-center gap-2 mt-4 text-sm text-teal hover:text-teal-bright transition-colors font-medium ${isAR ? "flex-row-reverse" : ""}`}
            >
              ahmed@phronesis-studio.com
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
