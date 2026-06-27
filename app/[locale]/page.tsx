import { useTranslations } from "next-intl";
import DiagnosisSection from "@/components/DiagnosisSection";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import YouTubeEmbed from "@/components/YouTubeEmbed";

// ─── Recovery exercises data (videoId from aioverview.md references) ────────
const RECOVERY_KEYS = ["squeeze", "doorway", "tennis", "heat"] as const;

// ─── Cause cards ─────────────────────────────────────────────────────────────
const CAUSE_KEYS = ["muscle", "posture", "nerve", "referred"] as const;

// ─── Small section label ─────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-widest text-blue-500 text-center mb-2">
      {children}
    </p>
  );
}

export default function Home() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-white">
      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-bold text-gray-900 text-lg">{t("nav.title")}</span>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 space-y-24 pb-24">

        {/* ── Hero ── */}
        <section className="pt-16 pb-4 text-center space-y-6">
          <p className="text-sm font-medium text-blue-500 uppercase tracking-widest">
            {t("hero.eyebrow")}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            {t("hero.title")}
            <br />
            <span className="text-blue-600">{t("hero.highlight")}</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-xl mx-auto">
            {t("hero.description")}
          </p>
          <a
            href="#emergency"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200"
          >
            {t("hero.cta")}
          </a>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-4">
            {(
              [
                ["pct", "pctLabel"],
                ["time", "timeLabel"],
                ["exercises", "exercisesLabel"],
              ] as const
            ).map(([val, label]) => (
              <div key={val} className="text-center">
                <p className="text-2xl font-bold text-gray-900">
                  {t(`hero.stats.${val}`)}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {t(`hero.stats.${label}`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Emergency / Safety Check ── */}
        <section id="emergency" className="scroll-mt-16 space-y-6">
          <SectionLabel>{t("emergency.sectionLabel")}</SectionLabel>
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 md:p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-red-900 mb-1">
                {t("emergency.title")}
              </h2>
              <p className="text-red-700 text-sm">{t("emergency.subtitle")}</p>
            </div>

            <ul className="space-y-3">
              {(t.raw("emergency.urgent.items") as string[]).map(
                (item: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      !
                    </span>
                    <span className="text-red-900 font-medium">{item}</span>
                  </li>
                )
              )}
            </ul>

            <div className="border-t border-red-200 pt-4">
              <p className="text-sm font-semibold text-red-700 mb-2">
                {t("emergency.seeDoctor.title")}
              </p>
              <ul className="space-y-1">
                {(t.raw("emergency.seeDoctor.items") as string[]).map(
                  (item: string, i: number) => (
                    <li key={i} className="text-sm text-red-700 flex gap-2">
                      <span>→</span>
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Safe nudge */}
          <div className="text-center">
            <p className="text-gray-500 mb-3">{t("emergency.safe")}</p>
            <a
              href="#diagnosis"
              className="inline-block border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition text-sm font-medium"
            >
              {t("emergency.safeBtn")}
            </a>
          </div>
        </section>

        {/* ── Symptom Checker (client) ── */}
        <DiagnosisSection />

        {/* ── Causes ── */}
        <section className="space-y-8">
          <SectionLabel>{t("causes.sectionLabel")}</SectionLabel>
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            {t("causes.title")}
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {CAUSE_KEYS.map((key) => (
              <div
                key={key}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100"
              >
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {t(`causes.${key}.title`)}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {t(`causes.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Recovery Exercises ── */}
        <section className="space-y-10">
          <div className="text-center space-y-2">
            <SectionLabel>{t("recovery.sectionLabel")}</SectionLabel>
            <h2 className="text-3xl font-bold text-gray-900">
              {t("recovery.title")}
            </h2>
            <p className="text-gray-500">{t("recovery.subtitle")}</p>
          </div>

          <div className="space-y-16">
            {RECOVERY_KEYS.map((key, idx) => {
              const videoId = t.raw(`recovery.${key}.videoId`) as string | null;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={key}
                  className={`flex flex-col ${videoId ? "md:flex-row" : ""} gap-8 items-center ${
                    videoId && !isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Video */}
                  {videoId && (
                    <div className="w-full md:w-1/2">
                      <YouTubeEmbed
                        videoId={videoId}
                        title={t(`recovery.${key}.title`)}
                      />
                    </div>
                  )}

                  {/* Text */}
                  <div className={`${videoId ? "md:w-1/2" : "w-full"} space-y-4`}>
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">
                        {t(`recovery.${key}.title`)}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {t(`recovery.${key}.desc`)}
                    </p>
                    <div className="flex flex-col gap-2">
                      <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-3 py-1.5 rounded-lg w-fit">
                        <span>✓</span>
                        {t(`recovery.${key}.tip`)}
                      </div>
                      <p className="text-xs text-gray-400 italic">
                        {t(`recovery.${key}.when`)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="space-y-6 max-w-2xl mx-auto w-full">
          <h2 className="text-3xl font-bold text-gray-900 text-center">
            {t("faq.title")}
          </h2>
          <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
            {(["q1", "q2", "q3", "q4"] as const).map((key) => (
              <details
                key={key}
                className="group bg-white"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer font-medium text-gray-900 hover:bg-gray-50 transition list-none">
                  {t(`faq.${key}.q`)}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 text-lg">
                    ↓
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-1 text-gray-600 text-sm leading-relaxed bg-gray-50">
                  {t(`faq.${key}.a`)}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ── Disclaimer ── */}
        <section className="max-w-2xl mx-auto w-full bg-gray-50 border border-gray-200 rounded-xl p-6 text-sm text-gray-500 space-y-1">
          <p className="font-semibold text-gray-700">{t("disclaimer.title")}</p>
          <p>{t("disclaimer.text")}</p>
          <p className="text-xs text-gray-400">{t("disclaimer.updated")}</p>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-100 py-8">
        <p className="text-center text-xs text-gray-400">
          {t("footer.copyright")}
        </p>
      </footer>
    </div>
  );
}
