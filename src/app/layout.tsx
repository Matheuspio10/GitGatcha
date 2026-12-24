import type { Metadata, Viewport } from "next";
import { Unbounded, Chakra_Petch, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { getCurrentUser } from "@/lib/session";
import { noteLeagueVisit } from "@/lib/leagueService";
import { after } from "next/server";
import { NextAuthProvider } from "@/components/Providers";
import { LevelUpModal } from "@/components/LevelUpModal";
import { SetupProfileModal } from "@/components/SetupProfileModal";
import { WelcomeModal } from "@/components/WelcomeModal";
import { OnboardingChecklist } from "@/components/OnboardingChecklist";
import { ReferralCapture } from "@/components/ReferralCapture";
import { Measure } from "@/components/Measure";
import Link from "next/link";
import { buildEarnGuide } from "@/lib/earnGuide";
import { getPackById } from "@/lib/packDefinitions";
import { STARTER_PACK_ID } from "@/lib/onboarding";
import { siteUrl } from "@/lib/siteUrl";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { getGameText } from "@/i18n/gameText.server";

// Display (logo, headings) · UI (body, card names) · Mono (numbers, hashes) · Script (Signature autograph)
const unbounded = Unbounded({ subsets: ["latin"], weight: ["600", "800"], variable: '--font-unbounded' });
const chakraPetch = Chakra_Petch({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: '--font-chakra' });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: '--font-jetbrains' });
const caveat = Caveat({ subsets: ["latin"], weight: ["700"], variable: '--font-caveat' });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('public.meta');
  return {
    // Absolute URLs for the og:image of the public card and player pages
    metadataBase: new URL(siteUrl()),
    title: t('title'),
    description: t('description'),
    // Installed on an iPhone home screen (the manifest covers Android and desktop)
    appleWebApp: { capable: true, title: 'GitGacha', statusBarStyle: 'black-translucent' },
    icons: { apple: '/icons/apple-touch-icon.png' },
  };
}

// No maximumScale: users must be able to pinch-zoom (WCAG 1.4.4). viewport-fit=cover
// lets the phone tab bar pad itself for the iPhone home indicator.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#06060b',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, locale] = await Promise.all([getCurrentUser(), getLocale()]);
  if (user) after(() => noteLeagueVisit(user.id));

  return (
    <html lang={locale} className="dark">
      <body className={`${unbounded.variable} ${chakraPetch.variable} ${jetbrainsMono.variable} ${caveat.variable} font-sans app-bg text-slate-50 min-h-screen overflow-x-hidden${user ? ' has-bottom-nav' : ''}`}>
        <NextIntlClientProvider>
        <NextAuthProvider>
          <Navbar username={user?.username || ''} currency={user?.currency || 0} userImage={user?.image} />
          <LevelUpModal />
          <SetupProfileModal />
          {!user && <ReferralCapture />}
          <Measure signedIn={!!user} />
          {user?.onboarding && !user.onboarding.welcomeSeen && (
            <WelcomeModal
              username={user.username}
              starterPackName={(await getGameText('gamePacks'))(`packs.${STARTER_PACK_ID}.name`, getPackById(STARTER_PACK_ID)?.name ?? 'Starter pack')}
              guestCards={user.onboarding.guestCards ?? 0}
              guide={buildEarnGuide(user.username)}
            />
          )}
          {user?.onboarding && <OnboardingChecklist />}
          <main className="container mx-auto px-4 pt-8 pb-[calc(2rem+var(--bottom-nav-h))]">
            {children}
            {!user && (
              <footer className="hide-on-focus mt-12 text-center text-xs">
                <Link href="/privacy" className="inline-block px-3 py-3 text-slate-400 underline hover:text-white">{(await getTranslations('privacy'))('footer')}</Link>
              </footer>
            )}
          </main>
        </NextAuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
