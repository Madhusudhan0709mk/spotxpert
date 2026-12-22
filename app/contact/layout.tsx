import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Contact Us & Book Consultation | SpotXpert AI',
  description:
    'Schedule a 30-minute technical strategy consultation with SpotXpert AI principal architects. Discuss AI transformation, cloud modernization, and dedicated agile pods.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={poppins.variable}>{children}</div>;
}
