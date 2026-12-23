"use client";
import { useMemo, useState } from "react";
import { PRODUCTS, CATS, bn } from "@/lib/data";
import { ProductCard, Reveal } from "@/components/ui";

export function Catalog({ initialCat = "all", initialQ = "" }: { initialCat?: string; initialQ?: string }) {
  const [cat, setCat] = useState(initialCat);
  const [q, setQ] = useState(initialQ);
  const [sort, setSort] = useState("pop");
  const [max, setMax] = useState(6000);
  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && p.price <= max && (q.trim() === "" || (p.name + p.short).includes(q.trim())));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name, "bn"));
    return l;
  }, [cat, q, sort, max]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-5">
          <div className="rounded-3xl bg-white p-5 shadow-soft">
            <h3 className="font-display text-lg font-bold text-leaf-deep">ক্যাটাগরি</h3>
            <div className="mt-3 space-y-1">
              {[["all", "সব পণ্য"], ...CATS.map((c) => [c.slug, c.name] as [string, string])].map(([slug, name]) => (
                <button key={slug} onClick={() => setCat(slug)} className={`block w-full rounded-xl px-3 py-2 text-left font-semibold transition ${cat === slug ? "bg-leaf text-cream" : "text-ink-soft hover:bg-leaf-mist"}`}>{name}</button>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-soft">
            <h3 className="font-display text-lg font-bold text-leaf-deep">সর্বোচ্চ দাম</h3>
            <input type="range" min={200} max={6000} step={100} value={max} onChange={(e) => setMax(+e.target.value)} className="mt-3 w-full accent-[#D97706]" />
            <p className="text-sm font-bold text-mango-dark">৳{bn(max)} পর্যন্ত (ডেমো দাম)</p>
          </div>
          <div className="rounded-3xl bg-leaf-deep p-5 text-cream shadow-soft">
            <p className="font-display text-lg font-bold text-mango-pale">কম্বো প্যাক চাই?</p>
            <p className="mt-1 text-sm text-cream/80">কোন কম্বো আপনার জন্য ঠিক হবে বুঝতে না পারলে সরাসরি WhatsApp-এ জিজ্ঞেস করুন।</p>
            <a href="https://wa.me/8801636633395" target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-full bg-mango px-5 py-2 font-bold text-leaf-darker">WhatsApp করুন</a>
          </div>
        </aside>
        <div>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="পণ্য খুঁজুন…" className="flex-1 rounded-full border-2 border-leaf/15 bg-white px-5 py-2.5" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border-2 border-leaf/15 bg-white px-4 py-2.5 font-semibold">
              <option value="pop">জনপ্রিয় আগে</option>
              <option value="low">দাম: কম থেকে বেশি</option>
              <option value="high">দাম: বেশি থেকে কম</option>
              <option value="name">নাম অনুযায়ী</option>
            </select>
          </div>
          <p className="mb-4 text-sm font-semibold text-ink-soft">{bn(list.length)}টি পণ্য পাওয়া গেছে</p>
          {list.length === 0 ? (
            <div className="rounded-3xl bg-white py-16 text-center shadow-soft">
              <p className="text-5xl">🍃</p>
              <p className="mt-3 font-bold text-leaf-deep">কোনো পণ্য মিলল না</p>
              <button onClick={() => { setCat("all"); setQ(""); setMax(6000); }} className="mt-4 rounded-full bg-mango px-6 py-2 font-bold text-leaf-darker">ফিল্টার মুছুন</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 90}><ProductCard p={p} /></Reveal>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
