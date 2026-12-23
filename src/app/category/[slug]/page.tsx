import { notFound } from "next/navigation";
import { CATS, byCat } from "@/lib/data";
import { ProductCard, Reveal } from "@/components/ui";

export function generateStaticParams() { return CATS.map((c) => ({ slug: c.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = CATS.find((x) => x.slug === params.slug);
  return { title: c ? `${c.name} — নন্দ ফুড` : "ক্যাটাগরি" };
}
export default function Category({ params }: { params: { slug: string } }) {
  const c = CATS.find((x) => x.slug === params.slug);
  if (!c) notFound();
  const items = byCat(c!.slug);
  return (
    <>
      <section className="relative overflow-hidden bg-leaf-deep">
        <img src={c!.img} alt={c!.name} className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-leaf-darker/95 to-leaf-deep/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 md:py-20">
          <p className="text-sm font-bold tracking-[0.2em] text-mango">{c!.en.toUpperCase()}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-cream md:text-6xl">{c!.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-cream/85">{c!.blurb}</p>
          <p className="mt-4 inline-block rounded-full bg-mango px-4 py-1.5 text-sm font-extrabold text-leaf-darker">সব দাম ডেমো দাম</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 90}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>
    </>
  );
}
