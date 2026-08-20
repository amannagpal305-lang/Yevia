import type { Metadata, Viewport } from 'next';
import './globals.css';
import { GlassNavbar } from '@/components/ui/GlassNavbar';
import { AIAssistantWidget } from '@/components/ui/AIAssistantWidget';
import { MobileBottomNav } from '@/components/navigation/MobileBottomNav';
import { PortalTransitionOverlay } from '@/components/auth/PortalTransitionOverlay';
import { SiteEntranceAnimation } from '@/components/ui/SiteEntranceAnimation';
import { SciFiCyberBackground } from '@/components/ui/SciFiCyberBackground';
import { AppProvider } from '@/lib/context/AppContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#09090b',
};

export const metadata: Metadata = {
  title: 'YEVIA - The Everyday Multi-Service Super-App Platform',
  description: 'Book rides, home maintenance, food delivery, electronics, and emergency services in one seamless liquid glass super-app.',
  keywords: 'superapp, yevia, cab booking, home services, food delivery, emergency sos, wallet, coins, laptop, electronics, plumber, electrician',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'YEVIA',
  },
  icons: {
    icon: '/yevia-logo.png',
    apple: '/yevia-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-white antialiased min-h-screen flex flex-col selection:bg-white selection:text-black relative touch-manipulation">
        <SciFiCyberBackground />
        <AppProvider>
          <SiteEntranceAnimation />
          <GlassNavbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 md:pb-6">
            {children}
          </main>
          <AIAssistantWidget />
          <MobileBottomNav />
          <PortalTransitionOverlay />
        </AppProvider>

        {/* Global Footer */}
        <footer className="border-t border-cyan-500/20 mt-16 py-8 text-center text-xs text-yevia-gray-400 pb-28 md:pb-8">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:space-x-2 space-y-1 sm:space-y-0">
              <span className="font-extrabold text-white tracking-wide">YEVIA</span>
              <span>
                © 2026. Founded & Engineered by{' '}
                <a href="tel:+919212253990" className="text-white hover:text-cyan-400 font-medium underline decoration-cyan-500/40 transition-colors">
                  Gurvansh Singh (+91 9212253990)
                </a>{' '}
                &{' '}
                <a href="tel:+917982363337" className="text-white hover:text-amber-400 font-medium underline decoration-amber-500/40 transition-colors">
                  Aman Nagpal (+91 7982363337)
                </a>.
              </span>
            </div>
            <div className="flex space-x-6">
              <a href="/api/v1/health" className="hover:text-white transition-colors">API Diagnostics</a>
              <a href="/subscription" className="hover:text-white transition-colors">YEVIA Plus & VIP</a>
              <a href="/wallet" className="hover:text-white transition-colors">Unified Wallet</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
