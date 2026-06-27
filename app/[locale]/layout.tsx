import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "肩胛骨疼痛？3分钟自我诊断 | Shoulder Blade Pain Recovery Guide",
  description:
    "Diagnose your shoulder blade pain and follow a medical-guideline recovery plan at home. 肩胛骨疼痛的原因、诊断和在家康复方案。",
  keywords:
    "shoulder blade pain, interscapular pain, 肩胛骨疼痛, dolor omóplato, upper back pain recovery",
  openGraph: {
    title: "Shoulder Blade Pain Recovery Guide",
    description:
      "3-minute self-diagnosis and at-home recovery plan for shoulder blade pain.",
    type: "website",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
