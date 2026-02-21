import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">Sandeep B Belaki's Engineering Blog</h1>
      <Link href="/blog/mobile-qa-test-plans" className="text-primary hover:underline group inline-flex items-center gap-2">
        Read: How I Structure Mobile QA Test Plans for Agile Teams
        <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
      </Link>
    </main>
  );
}
