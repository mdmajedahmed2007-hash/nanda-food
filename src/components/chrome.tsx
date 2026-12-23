"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/cart";
import { PHONE1, FB, WA, taka, CATS } from "@/lib/data";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-deep ring-2 ring-mango/70">
        <span className="font-display text-xl font-extrabold leading-none text-mango">ন</span>
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg md:text-xl font-bold ${dark ? "text-cream" : "text-leaf-deep"}`}>নন্দ <span className="text-mango-deep">ফুড</span></span>
        <span className={`block text-[10px] font-bold tracking-[0.22em] ${dark ? "text-cream/60" : "text-ink-soft"}`}>NANDA FOOD · CUMILLA</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { count, setOpen } = useCart();
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState(false);
  const router = useRouter();
  const path = usePathname();
  const nav = [["/", "হোম"], ["/category/combo", "কম্বো প্যাক"], ["/category/nuts", "প্রিমিয়াম বাদাম"], ["/category/seeds", "বীজ ও সিড মিক্স"], ["/category/dry-fruit", "শুকনো ফল ও খেজুর"], ["/category/health", "মধু ও হেলথ ফুড"], ["/shop", "সব পণ্য"], ["/about", "আমাদের কথা"], ["/contact", "যোগাযোগ"]];
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-leaf-darker text-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs md:text-[13px]">
          <p className="truncate font-semibold">🚚 সারা বাংলাদেশে হোম ডেলিভারি · ক্যাশ অন ডেলিভারি<span className="hidden sm:inline"> · আপনার পুষ্টির সঙ্গী নন্দ ফুড</span></p>
          <a href={`tel:+88${PHONE1.replace("-", "")}`} className="whitespace-nowrap font-bold text-mango hover:text-mango-pale">📞 {PHONE1}</a>
        </div>
      </div>
      <div className="border-b border-leaf/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <button className="lg:hidden text-2xl text-leaf-deep" onClick={() => setMenu(!menu)} aria-label="মেনু">☰</button>
          <Logo />
          <form className="mx-2 hidden flex-1 md:flex" onSubmit={(e) => { e.preventDefault(); router.push(`/shop?q=${encodeURIComponent(q)}`); }}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="কাজু, কম্বো, খেজুর, মধু খুঁজুন…" className="w-full rounded-l-full border-2 border-leaf/15 bg-white px-5 py-2.5 text-sm" />
            <button className="rounded-r-full bg-leaf px-5 font-bold text-cream hover:bg-leaf-soft">খুঁজুন</button>
          </form>
          <div className="ml-auto flex items-center gap-1 md:gap-2">
            <Link href="/track-order" className="hidden rounded-full px-3 py-2 text-sm font-bold text-leaf-deep hover:bg-leaf-pale md:block">📦 ট্র্যাক</Link>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="hidden rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white shadow-soft hover:brightness-95 md:block">WhatsApp</a>
            <button onClick={() => setOpen(true)} className="relative rounded-full bg-mango px-4 py-2 font-bold text-leaf-darker shadow-soft hover:bg-mango-deep hover:text-white">
              🧺 কার্ট
              {count > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-leaf-deep text-xs font-bold text-cream">{count}</span>}
            </button>
          </div>
        </div>
        <nav className="hidden bg-leaf-deep lg:block">
          <div className="mx-auto flex max-w-7xl items-center gap-1 px-4">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className={`whitespace-nowrap px-3 py-2.5 text-sm font-bold transition ${path === href ? "bg-mango text-leaf-darker" : "text-cream/90 hover:bg-leaf hover:text-mango-pale"}`}>{label}</Link>
            ))}
            <span className="ml-auto hidden whitespace-nowrap py-2.5 text-sm font-semibold text-mango-pale xl:block">২.১ মিলিয়ন ভিউয়ের ভাইরাল কম্বো · ১৫ হাজার ফলোয়ার</span>
          </div>
        </nav>
        {menu && (
          <nav className="border-t border-leaf/10 bg-cream px-4 py-3 lg:hidden">
            <form className="mb-3 flex md:hidden" onSubmit={(e) => { e.preventDefault(); setMenu(false); router.push(`/shop?q=${encodeURIComponent(q)}`); }}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="পণ্য খুঁজুন…" className="w-full rounded-l-full border-2 border-leaf/15 bg-white px-4 py-2 text-sm" />
              <button className="rounded-r-full bg-leaf px-4 font-bold text-cream">খুঁজুন</button>
            </form>
            {nav.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setMenu(false)} className="block rounded-xl px-3 py-2.5 font-bold text-leaf-deep hover:bg-leaf-pale">{label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal } = useCart();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-leaf-darker/60 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <aside className="drawer-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-lift">
        <div className="flex items-center justify-between border-b border-leaf/10 px-5 py-4">
          <h3 className="font-display text-xl font-bold text-leaf-deep">🧺 আপনার কার্ট</h3>
          <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-leaf-pale font-bold text-leaf-deep">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-5xl">🌿</p>
              <p className="mt-3 font-bold text-leaf-deep">কার্ট খালি</p>
              <p className="text-sm text-ink-soft">কম্বো প্যাক আর প্রিমিয়াম বাদাম দেখে আসুন।</p>
              <Link href="/shop" onClick={() => setOpen(false)} className="mt-5 inline-block rounded-full bg-mango px-6 py-2.5 font-bold text-leaf-darker">পণ্য দেখুন</Link>
            </div>
          ) : items.map((i) => (
            <div key={i.slug + i.weight} className="mb-3 flex gap-3 rounded-2xl bg-white p-3 shadow-soft">
              <img src={i.img} alt={i.name} className="h-16 w-16 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-bold leading-snug text-leaf-deep">{i.name}</p>
                <p className="text-xs text-ink-soft">{i.weight} · ডেমো দাম</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <button onClick={() => setQty(i.slug, i.weight, i.qty - 1)} className="h-7 w-7 rounded-full bg-leaf-pale font-bold text-leaf-deep">−</button>
                  <span className="w-6 text-center font-bold">{i.qty}</span>
                  <button onClick={() => setQty(i.slug, i.weight, i.qty + 1)} className="h-7 w-7 rounded-full bg-leaf-pale font-bold text-leaf-deep">+</button>
                  <button onClick={() => remove(i.slug, i.weight)} className="ml-auto text-xs font-bold text-red-600">বাদ দিন</button>
                </div>
              </div>
              <p className="font-extrabold text-mango-dark">{taka(i.price * i.qty)}</p>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="border-t border-leaf/10 px-5 py-4">
            <p className="flex justify-between font-bold text-leaf-deep"><span>সাবটোটাল (ডেমো দাম)</span><span>{taka(subtotal)}</span></p>
            <p className="mt-1 text-xs text-ink-soft">ডেলিভারি চার্জ অর্ডারের সময় নিশ্চিত হবে।</p>
            <Link href="/checkout" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-mango py-3.5 text-center font-extrabold text-leaf-darker shadow-soft hover:bg-mango-deep hover:text-white">চেকআউট করুন →</Link>
            <Link href="/cart" onClick={() => setOpen(false)} className="mt-2 block py-1 text-center text-sm font-bold text-leaf">কার্ট পেজে যান</Link>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-leaf-darker text-cream">
      <div className="leaf-pattern">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-4 text-sm leading-relaxed text-cream/75">আপনার পুষ্টির সঙ্গী নন্দ ফুড — প্রিমিয়াম বাদাম, বীজ, শুকনো ফল, খেজুর, মধু ও বিখ্যাত কম্বো প্যাক। ফ্রেশ ও প্রিমিয়াম কোয়ালিটি, সারা বাংলাদেশে হোম ডেলিভারি।</p>
            <p className="mt-3 text-sm font-bold text-mango">১৫ হাজার ফেসবুক ফলোয়ার · কুমিল্লা</p>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-mango-pale">পণ্য</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {CATS.map((c) => <li key={c.slug}><Link className="text-cream/80 hover:text-mango" href={`/category/${c.slug}`}>{c.name}</Link></li>)}
              <li><Link className="text-cream/80 hover:text-mango" href="/shop">সব পণ্য</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-mango-pale">সাহায্য</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link className="text-cream/80 hover:text-mango" href="/track-order">অর্ডার ট্র্যাক</Link></li>
              <li><Link className="text-cream/80 hover:text-mango" href="/policies">ডেলিভারি ও রিটার্ন নীতি</Link></li>
              <li><Link className="text-cream/80 hover:text-mango" href="/about">আমাদের কথা</Link></li>
              <li><Link className="text-cream/80 hover:text-mango" href="/contact">যোগাযোগ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-mango-pale">যোগাযোগ</h4>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              <li>📍 কুমিল্লা, বাংলাদেশ</li>
              <li>📞 <a className="hover:text-mango" href={`tel:+88${PHONE1.replace("-", "")}`}>{PHONE1}</a> (WhatsApp)</li>
              <li>💬 Facebook Messenger-এও অর্ডার করা যায়</li>
              <li><a className="font-bold text-mango hover:text-mango-pale" href={FB} target="_blank" rel="noreferrer">Facebook পেজ →</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 text-xs text-cream/55 md:flex-row md:justify-between">
            <p>© ২০২৬ নন্দ ফুড · কুমিল্লা</p>
            <p>ডেমো ওয়েবসাইট — দামগুলো ডেমো দাম, ছবি স্টক ফটো; আসল দাম ও ছবি মালিকের কাছ থেকে নিশ্চিত করে বসানো হবে।</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MobileNav() {
  const { count, setOpen } = useCart();
  const path = usePathname();
  const item = (href: string, icon: string, label: string) => (
    <Link href={href} className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold ${path === href ? "text-mango-dark" : "text-leaf-deep"}`}>
      <span className="text-xl leading-none">{icon}</span>{label}
    </Link>
  );
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-leaf/10 bg-cream/97 shadow-[0_-8px_24px_-12px_rgba(11,53,32,.4)] backdrop-blur lg:hidden">
      {item("/", "🏠", "হোম")}
      {item("/shop", "🛍️", "পণ্য")}
      <button onClick={() => setOpen(true)} className="relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold text-leaf-deep">
        <span className="text-xl leading-none">🧺</span>কার্ট
        {count > 0 && <span className="absolute right-1/2 top-0.5 translate-x-5 rounded-full bg-mango px-1.5 text-[10px] font-extrabold text-leaf-darker">{count}</span>}
      </button>
      {item("/track-order", "📦", "ট্র্যাক")}
      <a href={`tel:+88${PHONE1.replace("-", "")}`} className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold text-leaf-deep"><span className="text-xl leading-none">📞</span>কল</a>
    </nav>
  );
}

export function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return <div className="toast-in fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-leaf-deep px-5 py-2.5 font-bold text-cream shadow-lift lg:bottom-8">{toast}</div>;
}
