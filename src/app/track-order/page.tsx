"use client";
import { useEffect, useState } from "react";
import { taka, bn, PHONE1 } from "@/lib/data";
type Order = { ref: string; subtotal: number; name: string; phone: string; date: string; status: string; items: { name: string; weight: string; qty: number; price: number; img: string }[] };
export default function Track() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [q, setQ] = useState("");
  const [searched, setSearched] = useState(false);
  useEffect(() => { try { setOrders(JSON.parse(localStorage.getItem("nf-orders") || "[]")); } catch {} }, []);
  const shown = q.trim() ? orders.filter((o) => o.ref.toLowerCase().includes(q.trim().toLowerCase()) || o.phone.includes(q.trim())) : orders;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">📦 অর্ডার ট্র্যাক</h1>
      <p className="mt-2 text-ink-soft">এই ব্রাউজার থেকে করা অর্ডারগুলো এখানে দেখা যাবে। অর্ডার নম্বর (NF-2026-XXXX) বা মোবাইল নম্বর দিয়ে খুঁজুন। আসল অবস্থা জানতে WhatsApp/কলে যোগাযোগ করুন: {PHONE1}।</p>
      <form className="mt-6 flex" onSubmit={(e) => { e.preventDefault(); setSearched(true); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="NF-2026-1234 অথবা মোবাইল নম্বর" className="flex-1 rounded-l-full border-2 border-leaf/15 bg-white px-5 py-3 font-semibold" />
        <button className="rounded-r-full bg-leaf px-6 font-extrabold text-cream hover:bg-leaf-soft">খুঁজুন</button>
      </form>
      <div className="mt-8 space-y-4">
        {shown.length === 0 ? (
          <div className="rounded-[2rem] bg-white py-14 text-center shadow-soft">
            <p className="text-5xl">🍃</p>
            <p className="mt-3 font-display text-xl font-bold text-leaf-deep">{searched && q ? "এই নম্বরে কোনো অর্ডার পাওয়া যায়নি" : "এখনো কোনো অর্ডার নেই"}</p>
            <p className="text-sm text-ink-soft">অর্ডার করলে তা এখানে দেখা যাবে।</p>
          </div>
        ) : shown.map((o) => (
          <div key={o.ref} className="rounded-[2rem] bg-white p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xl font-extrabold text-leaf-deep">{o.ref}</p>
              <span className="rounded-full bg-leaf-pale px-3 py-1 text-xs font-extrabold text-leaf">{o.status}</span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">{o.name} · {o.phone} · {new Date(o.date).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" })}</p>
            <div className="mt-4 space-y-2">
              {o.items.map((i, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img src={i.img} alt="" className="h-10 w-10 rounded-lg object-cover" />
                  <p className="flex-1 text-sm font-semibold">{i.name} <span className="text-ink-soft">({i.weight} × {bn(i.qty)})</span></p>
                  <b>{taka(i.price * i.qty)}</b>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs font-bold">
              {["অর্ডার পাঠানো", "নিশ্চিতকরণ", "ডেলিভারি"].map((s, i) => (
                <div key={s} className="flex flex-1 items-center gap-2">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-mango text-leaf-darker" : "bg-leaf-pale text-ink-soft"}`}>{bn(i + 1)}</span>
                  <span className={i === 0 ? "text-leaf-deep" : "text-ink-soft"}>{s}</span>
                  {i < 2 && <span className="h-0.5 flex-1 bg-leaf-pale" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
