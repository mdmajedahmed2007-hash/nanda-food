"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/cart";
import { taka, WA, bn } from "@/lib/data";

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [f, setF] = useState({ name: "", phone: "", address: "", district: "", note: "" });
  const [err, setErr] = useState("");
  const set = (k: string, v: string) => setF({ ...f, [k]: v });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) { setErr("কার্ট খালি — আগে পণ্য যোগ করুন।"); return; }
    if (f.name.trim().length < 3) { setErr("সঠিক নাম লিখুন।"); return; }
    if (!/^01[3-9]\d{8}$/.test(f.phone.replace(/[\s-]/g, ""))) { setErr("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)।"); return; }
    if (f.address.trim().length < 8) { setErr("বিস্তারিত ঠিকানা লিখুন।"); return; }
    const ref = "NF-2026-" + Math.floor(1000 + Math.random() * 9000);
    const lines = items.map((i, idx) => `${bn(idx + 1)}. ${i.name} — ${i.weight} × ${bn(i.qty)} = ${taka(i.price * i.qty)}`).join("\n");
    const msg = `আসসালামু আলাইকুম, নন্দ ফুড। নতুন অর্ডার (${ref}):\n${lines}\nসাবটোটাল (ডেমো দাম): ${taka(subtotal)}\nডেলিভারি চার্জ: অর্ডারে নিশ্চিত করবেন\nপেমেন্ট: ক্যাশ অন ডেলিভারি\n—\nনাম: ${f.name}\nমোবাইল: ${f.phone}\nঠিকানা: ${f.address}${f.district ? ", " + f.district : ""}${f.note ? "\nনোট: " + f.note : ""}\n(ডেমো ওয়েবসাইট থেকে অর্ডার)`;
    const order = { ref, items, subtotal, name: f.name, phone: f.phone, address: f.address, district: f.district, date: new Date().toISOString(), status: "WhatsApp-এ পাঠানো হয়েছে" };
    try {
      const prev = JSON.parse(localStorage.getItem("nf-orders") || "[]");
      localStorage.setItem("nf-orders", JSON.stringify([order, ...prev]));
      sessionStorage.setItem("nf-last-order", ref);
    } catch {}
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank");
    clear();
    router.push("/order-success");
  };
  const input = "w-full rounded-2xl border-2 border-leaf/15 bg-white px-4 py-3 font-semibold";
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">চেকআউট</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">তথ্য দিয়ে অর্ডার করলে বিবরণ সরাসরি তাদের WhatsApp-এ যাবে। দাম ডেমো দাম — আসল দর ও ডেলিভারি চার্জ তারাই নিশ্চিত করবেন। পেমেন্ট ক্যাশ অন ডেলিভারি।</p>
      {items.length === 0 ? (
        <div className="mt-8 rounded-[2rem] bg-white py-16 text-center shadow-soft">
          <p className="text-6xl">🧺</p>
          <p className="mt-4 font-display text-2xl font-bold text-leaf-deep">কার্ট খালি</p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-mango px-8 py-3 font-extrabold text-leaf-darker">পণ্য দেখুন</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4 rounded-[2rem] bg-white p-6 shadow-soft md:p-8">
            <h2 className="font-display text-2xl font-bold text-leaf-deep">ডেলিভারির তথ্য</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1 block font-bold text-leaf-deep">আপনার নাম *</span><input className={input} value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="যেমন: মোঃ রহিম উদ্দিন" /></label>
              <label className="block"><span className="mb-1 block font-bold text-leaf-deep">মোবাইল নম্বর *</span><input className={input} value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" /></label>
            </div>
            <label className="block"><span className="mb-1 block font-bold text-leaf-deep">বিস্তারিত ঠিকানা *</span><textarea className={input} rows={3} value={f.address} onChange={(e) => set("address", e.target.value)} placeholder="বাসা/হোল্ডিং, রোড, এলাকা, উপজেলা" /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1 block font-bold text-leaf-deep">জেলা</span><input className={input} value={f.district} onChange={(e) => set("district", e.target.value)} placeholder="যেমন: ঢাকা" /></label>
              <label className="block"><span className="mb-1 block font-bold text-leaf-deep">নোট (ঐচ্ছিক)</span><input className={input} value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="বিশেষ কোনো নির্দেশনা" /></label>
            </div>
            <div className="rounded-2xl bg-leaf-mist p-4">
              <p className="font-bold text-leaf-deep">💵 পেমেন্ট: ক্যাশ অন ডেলিভারি</p>
              <p className="mt-1 text-sm text-ink-soft">সারা বাংলাদেশে হোম ডেলিভারি — ডেলিভারি চার্জ অর্ডারের সময় নিশ্চিত হবে।</p>
            </div>
            {err && <p className="rounded-2xl bg-red-50 px-4 py-3 font-bold text-red-700">⚠️ {err}</p>}
          </div>
          <aside className="h-fit rounded-[2rem] bg-leaf-deep p-6 text-cream shadow-card">
            <h2 className="font-display text-xl font-bold text-mango-pale">অর্ডারের বিবরণ</h2>
            <div className="mt-4 space-y-3">
              {items.map((i) => (
                <div key={i.slug + i.weight} className="flex items-center gap-3">
                  <img src={i.img} alt="" className="h-11 w-11 rounded-xl object-cover" />
                  <div className="flex-1 leading-tight"><p className="text-sm font-bold">{i.name}</p><p className="text-xs text-cream/70">{i.weight} × {bn(i.qty)}</p></div>
                  <b>{taka(i.price * i.qty)}</b>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-2 border-t border-cream/15 pt-4">
              <p className="flex justify-between"><span>সাবটোটাল (ডেমো দাম)</span><b>{taka(subtotal)}</b></p>
              <p className="flex justify-between text-cream/80"><span>ডেলিভারি চার্জ</span><span>নিশ্চিত হবে</span></p>
            </div>
            <button type="submit" className="mt-6 w-full rounded-full bg-mango py-4 font-extrabold text-leaf-darker shadow-lift transition hover:bg-mango-deep hover:text-white">WhatsApp-এ অর্ডার পাঠান →</button>
            <p className="mt-3 text-center text-xs text-cream/60">ডেমো ওয়েবসাইট — অর্ডারটি WhatsApp বার্তা হিসেবে তাদের কাছে যাবে।</p>
          </aside>
        </form>
      )}
    </div>
  );
}
