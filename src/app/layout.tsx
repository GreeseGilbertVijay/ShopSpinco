import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/components/AuthProvider';
import { CheckoutSelectionProvider } from '@/components/CheckoutSelectionProvider';
import SiteChrome from '@/components/SiteChrome';

export const metadata: Metadata = {
  title: 'ShopSpinco',
  description: 'Quality freeze-dried products, made simple.',
  icons: { icon: '/logo.png' },
  verification: {
    other: {
      'norton-safeweb-site-verification':
        'HEZVTMYHD23CYZELH2EKX0-SR83OFMTQAQEOLYMHPYG32TKB5DUUZESNTIGP2T2-WXJL0P8I07-AO7QQQRH5NWJWVO7VIH-X85T1IY0BO9-S3F5NRHDL4S1QLQ5H2VE2',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <AuthProvider>
          <CheckoutSelectionProvider>
            <div className="app-shell">
              <SiteChrome>{children}</SiteChrome>
            </div>
          </CheckoutSelectionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
