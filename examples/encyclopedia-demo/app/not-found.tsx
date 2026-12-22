import Link from 'next/link';
export default function NotFound() {
  return <main className="shell main-content"><h1>Entry not found</h1><p>The requested entry is unavailable in this public demo catalogue.</p><Link href="/">Return to catalogue</Link></main>;
}
