import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-7xl">🍃</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-leaf-deep">পেজটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-ink-soft">এই পথটা হয়তো ভুল দিকে গেছে।</p>
      <Link href="/" className="mt-7 inline-block rounded-full bg-mango px-8 py-3 font-extrabold text-leaf-darker hover:bg-mango-deep hover:text-white">হোমপেজে ফিরুন</Link>
    </div>
  );
}
