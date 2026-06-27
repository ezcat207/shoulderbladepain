"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const SYMPTOM_IDS = ["muscle", "posture", "radiating", "internal"] as const;

const ICONS: Record<string, string> = {
  muscle: "🪢",
  posture: "🪑",
  radiating: "⚡",
  internal: "🫀",
};

export default function DiagnosisSection() {
  const t = useTranslations("diagnosis");
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="diagnosis" className="space-y-8 scroll-mt-8">
      <div className="text-center space-y-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
          {t("sectionLabel")}
        </p>
        <h3 className="text-3xl font-bold text-gray-900">{t("title")}</h3>
        <p className="text-gray-500">{t("subtitle")}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {SYMPTOM_IDS.map((id) => {
          const isSelected = selected === id;
          return (
            <button
              key={id}
              onClick={() => setSelected(isSelected ? null : id)}
              className={`p-6 rounded-xl border-2 text-left transition-all duration-200 ${
                isSelected
                  ? "border-blue-500 bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{ICONS[id]}</span>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 leading-snug">
                    {t(`symptoms.${id}.label`)}
                  </p>
                  {isSelected && (
                    <div className="mt-3 space-y-1">
                      <p className="text-sm font-medium text-blue-600">
                        {t("cause")}
                        {t(`symptoms.${id}.cause`)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {t(`symptoms.${id}.detail`)}
                      </p>
                    </div>
                  )}
                </div>
                <span
                  className={`text-lg transition-transform ${isSelected ? "rotate-90 text-blue-500" : "text-gray-300"}`}
                >
                  ›
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
