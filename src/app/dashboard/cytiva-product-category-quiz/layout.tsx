import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cytiva Product Category Quiz',
};

export default function CytivaQuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
