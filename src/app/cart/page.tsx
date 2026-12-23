"use client";
import Link from "next/link";
import { useCart } from "@/context/cart";
import { taka } from "@/lib/data";
export default function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl font-extrabold text-leaf-deep">🧺 আপনার কার্ট</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-[2rem] bg-white py-16 text-center shadow-soft">
          <p className="text-6xl">🌿</p>
          <p className="mt-4 font-display text-2xl font-bold text-leaf-deep">কার্ট এখনো খালি</p>
          <p className="mt-1 text-ink-soft">কম্বো প্যাক বা পছন্দের বাদাম দিয়ে শুরু করুন।</p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-mango px-8 py-3 font-extrabold text-leaf-darker">পণ্য দেখুন</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-3">
            {items.map((i) => (
              <div key={i.slug + i.weight} className="flex gap-4 rounded-3xl bg-white p-4 shadow-soft">
                <img src={i.img} alt={i.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div className="flex-1">
                  <Link href={`/product/${i.slug}`} className="font-display text-lg font-bold text-leaf-deep hover:text-mango-dark">{i.name}</Link>
                  <p className="text-sm text-ink-soft">{i.weight} · ডেমো দাম {taka(i.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => setQty(i.slug, i.weight, i.qty - 1)} className="h-8 w-8 rounded-full bg-leaf-pale font-extrabold text-leaf-deep">−</button>
                    <span className="w-7 text-center font-extrabold">{i.qty}</span>
                    <button onClick={() => setQty(i.slug, i.weight, i.qty + 1)} className="h-8 w-8 rounded-full bg-leaf-pale font-extrabold text-leaf-deep">+</button>
                    <button onClick={() => remove(i.slug, i.weight)} className="ml-2 text-sm font-bold text-red-600">বাদ দিন</button>
                  </div>
                </div>
                <p className="font-extrabold text-mango-dark">{taka(i.price * i.qty)}</p>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-[2rem] bg-leaf-deep p-6 text-cream shadow-card">
            <h2 className="font-display text-xl font-bold text-mango-pale">অর্ডার সারসংক্ষেপ</h2>
            <p className="mt-4 flex justify-between"><span>সাবটোটাল (ডেমো দাম)</span><b>{taka(subtotal)}</b></p>
            <p className="mt-2 flex justify-between text-cream/80"><span>ডেলিভারি চার্জ</span><span>অর্ডারে নিশ্চিত হবে</span></p>
            <p className="mt-2 flex justify-between text-cream/80"><span>পেমেন্ট</span><span>ক্যাশ অন ডেলিভারি</span></p>
            <Link href="/checkout" className="mt-6 block rounded-full bg-mango py-3.5 text-center font-extrabold text-leaf-darker hover:bg-mango-deep hover:text-white">চেকআউট করুন →</Link>
            <Link href="/shop" className="mt-3 block text-center font-bold text-mango-pale hover:text-mango">আরও কেনাকাটা</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
