"use client";
import Link from "next/link";
import { useEffect, useRef, ReactNode } from "react";
import { Product, taka, CATS } from "@/lib/data";
import { useCart } from "@/context/cart";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const t = setTimeout(() => el.classList.add("in"), 900);
    const r = el.getBoundingClientRect();
    if (r.top >= window.innerHeight) el.classList.add("armed");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }), { threshold: 0.05, rootMargin: "0px 0px -4% 0px" });
    io.observe(el);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionHead({ kicker, title, sub, dark = false }: { kicker: string; title: string; sub?: string; dark?: boolean }) {
  return (
    <Reveal className="mb-8 md:mb-12">
      <p className={`flex items-center gap-2 text-sm font-bold tracking-wide ${dark ? "text-mango" : "text-mango-dark"}`}>
        <span className="inline-block h-[2px] w-8 bg-mango" />{kicker}
      </p>
      <h2 className={`mt-2 font-display text-3xl md:text-5xl font-bold leading-tight ${dark ? "text-cream" : "text-leaf-deep"}`}>{title}</h2>
      {sub && <p className={`mt-3 max-w-2xl ${dark ? "text-cream/75" : "text-ink-soft"}`}>{sub}</p>}
    </Reveal>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { add, setOpen } = useCart();
  const cat = CATS.find((c) => c.slug === p.cat);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-leaf/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <Link href={`/product/${p.slug}`} className="relative block overflow-hidden">
        <img src={p.img} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" />
        {p.badge && <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow ${p.cat === "combo" ? "bg-berry" : "bg-mango-deep"}`}>{p.badge}</span>}
        <span className="absolute right-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[11px] font-bold text-mango-dark">ডেমো দাম</span>
      </Link>
      <div className="flex flex-1 flex-col p-4 md:p-5">
        <p className="text-xs font-bold text-leaf-soft">{cat?.name}</p>
        <Link href={`/product/${p.slug}`} className="mt-1 font-display text-lg font-bold leading-snug text-leaf-deep hover:text-mango-dark">{p.name}</Link>
        <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{p.short}</p>
        <div className="mt-auto pt-4">
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-xl font-extrabold text-mango-dark">{taka(p.price)}</span>
            {p.oldPrice && <span className="text-sm text-ink-soft line-through">{taka(p.oldPrice)}</span>}
            <span className="text-xs text-ink-soft">/ {p.unit}</span>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => add({ slug: p.slug, name: p.name, img: p.img, weight: (p.weights.find((x) => x.mult === 1) || p.weights[0]).label, price: p.price, qty: 1 })}
              className="rounded-full border-2 border-leaf px-3 py-2 text-sm font-bold text-leaf transition hover:bg-leaf hover:text-cream">কার্টে রাখুন</button>
            <button onClick={() => { add({ slug: p.slug, name: p.name, img: p.img, weight: (p.weights.find((x) => x.mult === 1) || p.weights[0]).label, price: p.price, qty: 1 }); setOpen(true); }}
              className="rounded-full bg-mango px-3 py-2 text-sm font-bold text-leaf-darker shadow-soft transition hover:bg-mango-deep hover:text-white">
              অর্ডার করুন
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
