import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anurag  | Educator & Mentor',
  description: 'Personal teaching portfolio of Anurag G, Assistant Professor with 6 years of experience.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
