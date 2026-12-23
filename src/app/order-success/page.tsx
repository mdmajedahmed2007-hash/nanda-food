"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { taka, PHONE1 } from "@/lib/data";
type Order = { ref: string; subtotal: number; name: string; items: { name: string; weight: string; qty: number; price: number }[] };
export default function Success() {
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => {
    try {
      const ref = sessionStorage.getItem("nf-last-order");
      const all: Order[] = JSON.parse(localStorage.getItem("nf-orders") || "[]");
      setOrder(all.find((o) => o.ref === ref) || all[0] || null);
    } catch {}
  }, []);
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 text-center md:py-20">
      <p className="text-7xl">🥭</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-leaf-deep">অর্ডার WhatsApp-এ পাঠানো হয়েছে!</h1>
      <p className="mx-auto mt-3 max-w-xl text-ink-soft">WhatsApp-এ বার্তাটি পাঠানো সম্পূর্ণ করুন — নন্দ ফুড সেখানেই আসল দর, ডেলিভারি চার্জ ও সময় নিশ্চিত করবেন। পেমেন্ট ক্যাশ অন ডেলিভারি।</p>
      {order && (
        <div className="mx-auto mt-8 max-w-lg rounded-[2rem] bg-white p-6 text-left shadow-soft">
          <p className="flex justify-between"><span className="font-bold text-ink-soft">অর্ডার নম্বর</span><b className="text-leaf-deep">{order.ref}</b></p>
          <div className="mt-4 space-y-2 border-t border-leaf/10 pt-4">
            {order.items.map((i, idx) => <p key={idx} className="flex justify-between text-sm"><span>{i.name} ({i.weight} × {i.qty})</span><b>{taka(i.price * i.qty)}</b></p>)}
          </div>
          <p className="mt-4 flex justify-between border-t border-leaf/10 pt-4 font-extrabold text-leaf-deep"><span>সাবটোটাল (ডেমো দাম)</span><span className="text-mango-dark">{taka(order.subtotal)}</span></p>
        </div>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/track-order" className="rounded-full bg-leaf px-7 py-3 font-extrabold text-cream hover:bg-leaf-soft">অর্ডার ট্র্যাক করুন</Link>
        <Link href="/shop" className="rounded-full bg-mango px-7 py-3 font-extrabold text-leaf-darker hover:bg-mango-deep hover:text-white">আরও কেনাকাটা</Link>
      </div>
      <p className="mt-6 text-sm text-ink-soft">জরুরি প্রয়োজনে কল করুন: <a className="font-bold text-leaf" href={`tel:+88${PHONE1.replace("-", "")}`}>{PHONE1}</a></p>
    </div>
  );
}
