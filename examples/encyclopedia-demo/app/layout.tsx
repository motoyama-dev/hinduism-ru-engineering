import type { Metadata } from 'next';
import Link from 'next/link';
import { demoOrigin } from '../lib/metadata';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(demoOrigin),
  title: { default: 'Encyclopedia | Engineering demo', template: '%s | Engineering demo' },
  description: 'Independent synthetic demonstration of encyclopedia search and graph navigation.',
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <header className="site-header"><div className="shell header-inner">
      <Link className="brand" href="/" aria-label="Encyclopedia engineering demo home"><span className="brand-mark" aria-hidden="true">H</span><span>HINDUISM.RU<small>ENGINEERING DEMO</small></span></Link>
      <nav aria-label="Main navigation"><Link href="/">Catalogue</Link></nav>
    </div></header>
    {children}
    <footer className="shell footer"><span>Independent synthetic demonstration</span><span>Next.js · TypeScript · Typed relations</span></footer>
  </body></html>;
}
