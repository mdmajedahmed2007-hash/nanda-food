"use client";
import Link from "next/link";
import { useState } from "react";
import { bySlug, byCat, taka, CATS, WA, PHONE1 } from "@/lib/data";
import { useCart } from "@/context/cart";
import { ProductCard, Reveal } from "@/components/ui";

export default function ProductClient({ slug }: { slug: string }) {
  const p = bySlug(slug)!;
  const { add, setOpen } = useCart();
  const [img, setImg] = useState(p.img);
  const [wi, setWi] = useState(Math.max(0, p.weights.findIndex((x) => x.mult === 1)));
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "delivery" | "order">("desc");
  const w = p.weights[Math.min(wi, p.weights.length - 1)];
  const price = Math.round(p.price * w.mult);
  const cat = CATS.find((c) => c.slug === p.cat);
  const related = byCat(p.cat).filter((x) => x.slug !== p.slug).slice(0, 3);
  const addToCart = (openDrawer: boolean) => {
    add({ slug: p.slug, name: p.name, img: p.img, weight: w.label, price, qty });
    if (openDrawer) setOpen(true);
  };
  const waOrder = () => {
    const msg = `আসসালামু আলাইকুম, নন্দ ফুড। অর্ডার করতে চাই:\nপণ্য: ${p.name}\nপরিমাণ: ${w.label} × ${qty}\nডেমো দাম: ${taka(price * qty)} (আসল দর নিশ্চিত করবেন)\n(ডেমো ওয়েবসাইট থেকে)`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-28 md:py-12 lg:pb-12">
      <nav className="mb-6 text-sm font-semibold text-ink-soft">
        <Link href="/" className="hover:text-mango-dark">হোম</Link> / <Link href={`/category/${p.cat}`} className="hover:text-mango-dark">{cat?.name}</Link> / <span className="text-leaf-deep">{p.name}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] shadow-card">
            <img src={img} alt={p.name} className="aspect-[4/3] w-full object-cover" />
            {p.badge && <span className={`absolute left-4 top-4 rounded-full px-4 py-1.5 font-extrabold text-white shadow ${p.season === "prebook" ? "bg-leaf" : "bg-mango-deep"}`}>{p.badge}</span>}
            <span className="absolute right-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-extrabold text-mango-dark">ডেমো দাম · স্টক ছবি</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {p.gallery.map((g) => (
              <button key={g} onClick={() => setImg(g)} className={`overflow-hidden rounded-2xl ring-offset-2 transition ${img === g ? "ring-4 ring-mango" : "opacity-75 hover:opacity-100"}`}>
                <img src={g} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="font-bold text-leaf-soft">{cat?.name} · কুমিল্লা</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight text-leaf-deep md:text-5xl">{p.name}</h1>
          <p className="mt-3 text-lg text-ink-soft">{p.short}</p>
          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold text-mango-dark">{taka(price)}</span>
            {p.oldPrice && w.mult === 1 && <span className="text-lg text-ink-soft line-through">{taka(p.oldPrice)}</span>}
            <span className="rounded-full bg-mango-pale px-3 py-1 text-xs font-extrabold text-mango-dark">ডেমো দাম — আসল দর অর্ডারে নিশ্চিত হবে</span>
          </div>
          <p className="mt-6 font-bold text-leaf-deep">পরিমাণ বেছে নিন</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.weights.map((x, i) => (
              <button key={x.label} onClick={() => setWi(i)} className={`rounded-full px-5 py-2.5 font-bold transition ${wi === i ? "bg-leaf text-cream shadow-soft" : "bg-white text-leaf-deep ring-2 ring-leaf/15 hover:ring-mango"}`}>
                {x.label} · {taka(p.price * x.mult)}
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <p className="font-bold text-leaf-deep">সংখ্যা</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 rounded-full bg-leaf-pale text-lg font-extrabold text-leaf-deep">−</button>
              <span className="w-8 text-center text-lg font-extrabold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="h-10 w-10 rounded-full bg-leaf-pale text-lg font-extrabold text-leaf-deep">+</button>
            </div>
            <p className="ml-auto font-bold text-ink-soft">মোট: <span className="text-xl font-extrabold text-mango-dark">{taka(price * qty)}</span></p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button onClick={() => addToCart(false)} className="rounded-full border-2 border-leaf py-3.5 font-extrabold text-leaf transition hover:bg-leaf hover:text-cream">🧺 কার্টে রাখুন</button>
            <button onClick={() => addToCart(true)} className="rounded-full bg-mango py-3.5 font-extrabold text-leaf-darker shadow-soft transition hover:bg-mango-deep hover:text-white">এখনই অর্ডার করুন</button>
            <button onClick={waOrder} className="rounded-full bg-[#25D366] py-3.5 font-extrabold text-white shadow-soft hover:brightness-95">WhatsApp-এ অর্ডার</button>
            <a href={`tel:+88${PHONE1.replace("-", "")}`} className="rounded-full bg-leaf-deep py-3.5 text-center font-extrabold text-cream hover:bg-leaf">📞 কল করুন {PHONE1}</a>
          </div>
          <ul className="mt-7 space-y-2 rounded-3xl bg-leaf-mist p-5">
            {p.points.map((pt) => <li key={pt} className="flex gap-2 font-semibold text-leaf-deep"><span className="text-mango-deep">✓</span>{pt}</li>)}
          </ul>
          {p.items && (
            <div className="mt-4 rounded-3xl bg-mango-pale/60 p-5 ring-1 ring-mango/30">
              <p className="font-display text-lg font-extrabold text-leaf-deep">কম্বোতে যা যা থাকছে</p>
              <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {p.items.map((it) => <li key={it} className="flex gap-2 font-semibold text-ink-soft"><span className="text-berry">✦</span>{it}</li>)}
              </ul>
            </div>
          )}
        </Reveal>
      </div>

      <div className="mt-14">
        <div className="flex gap-2 border-b-2 border-leaf/10">
          {([["desc", "বিবরণ"], ["delivery", "ডেলিভারি ও পেমেন্ট"], ["order", "অর্ডারের নিয়ম"]] as const).map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-t-2xl px-5 py-3 font-extrabold transition ${tab === k ? "bg-leaf text-cream" : "text-ink-soft hover:text-leaf-deep"}`}>{label}</button>
          ))}
        </div>
        <div className="rounded-b-3xl bg-white p-6 leading-relaxed text-ink-soft shadow-soft md:p-8">
          {tab === "desc" && <p>{p.desc}</p>}
          {tab === "delivery" && <p>তাদের ফেসবুক পেজ অনুযায়ী সারা বাংলাদেশে হোম ডেলিভারি ও ক্যাশ অন ডেলিভারি রয়েছে। ডেলিভারি চার্জ ও সময় পেজে উল্লেখ নেই — অর্ডারের সময় WhatsApp-এ নিশ্চিত করা হবে।</p>}
          {tab === "order" && <p>কার্টে রেখে চেকআউট করুন — অর্ডারের বিবরণ সরাসরি তাদের WhatsApp নম্বরে ({PHONE1}) যাবে। অথবা উপরের WhatsApp বাটন/কল করে সরাসরি অর্ডার করুন। দামগুলো ডেমো দাম; আসল দর তারাই নিশ্চিত করবেন।</p>}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-3xl font-bold text-leaf-deep">একই ক্যাটাগরির আরও পণ্য</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => <Reveal key={r.slug} delay={i * 90}><ProductCard p={r} /></Reveal>)}
          </div>
        </section>
      )}

      {/* sticky mobile order bar */}
      <div className="fixed bottom-14 left-0 right-0 z-30 flex items-center gap-3 border-t border-leaf/10 bg-cream/97 px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(11,53,32,.4)] backdrop-blur lg:hidden">
        <div className="leading-tight">
          <p className="font-extrabold text-mango-dark">{taka(price * qty)}</p>
          <p className="text-[11px] font-semibold text-ink-soft">{w.label} · ডেমো দাম</p>
        </div>
        <button onClick={() => addToCart(true)} className="flex-1 rounded-full bg-mango py-3 font-extrabold text-leaf-darker shadow-soft">অর্ডার করুন</button>
      </div>
    </div>
  );
}
