'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

// /dashboard renders its own portal shell (header + sidebar), see app/dashboard/layout.tsx.
const NO_CHROME_ROUTES = ['/dashboard', '/process-technology', '/cytiva-product-category-quiz', '/lab-essentials-quiz', '/nitrosamines-quiz'];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideChrome = NO_CHROME_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`)
  );

  if (hideChrome) {
    return <main className="flex-1 flex flex-col">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col pt-[74px]">{children}</main>
      <Footer />
    </>
  );
}
