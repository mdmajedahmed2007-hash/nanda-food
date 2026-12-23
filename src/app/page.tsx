"use client";
import Link from "next/link";
import { CATS, byCat, bySlug, WA, PHONE1, taka } from "@/lib/data";
import { ProductCard, Reveal, SectionHead } from "@/components/ui";

const MARQUEE = ["আপনার পুষ্টির সঙ্গী নন্দ ফুড", "ফ্রেশ ও প্রিমিয়াম কোয়ালিটি", "সারা বাংলাদেশে হোম ডেলিভারি", "ক্যাশ অন ডেলিভারি", "২.১ মিলিয়ন ভিউয়ের ভাইরাল কম্বো", "কুমিল্লা থেকে আপনার দরজায়"];

export default function Home() {
  const combos = byCat("combo");
  const nuts = byCat("nuts").slice(0, 4);
  const seeds = byCat("seeds").slice(0, 4);
  const dry = byCat("dry-fruit").slice(0, 4);
  const viral = bySlug("viral-combo-20")!;
  const best = ["premium-combo-10", "mixed-nuts", "cashew-raw", "seed-mix", "peanut-butter", "almond"].map((s) => bySlug(s)!);
  return (
    <>
      {/* HERO — editorial split */}
      <section className="relative overflow-hidden bg-cream">
        <div className="leaf-pattern absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-leaf-deep px-4 py-1.5 text-sm font-extrabold text-mango-pale">
              <span className="h-2 w-2 animate-pulse rounded-full bg-berry" /> কুমিল্লা · ১৫ হাজার ফেসবুক ফলোয়ার
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.12] text-leaf-deep md:text-6xl lg:text-[4.2rem]">
              আপনার পুষ্টির সঙ্গী<br />
              <span className="text-mango-deep">নন্দ ফুড</span><span className="text-berry">।</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              প্রিমিয়াম বাদাম, বীজ, শুকনো ফল, খেজুর আর মধু — আর সবার প্রিয় <b className="text-leaf-deep">কম্বো প্যাক</b>, যার একটি রিলই দেখেছে <b className="text-leaf-deep">২১ লাখের বেশি মানুষ</b>। ফ্রেশ ও প্রিমিয়াম কোয়ালিটি, সারা বাংলাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি।
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/category/combo" className="rounded-full bg-leaf px-7 py-3.5 font-extrabold text-cream shadow-lift transition hover:-translate-y-0.5 hover:bg-leaf-deep">কম্বো প্যাক দেখুন →</Link>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-7 py-3.5 font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:brightness-95">WhatsApp-এ অর্ডার</a>
              <Link href="/shop" className="rounded-full border-2 border-leaf/25 bg-white/70 px-7 py-3.5 font-extrabold text-leaf-deep transition hover:border-mango">সব পণ্য</Link>
            </div>
            <div className="mt-9 grid max-w-lg grid-cols-3 divide-x divide-leaf/15">
              {[["২.১M+", "ভাইরাল রিলের ভিউ"], ["১৫ হাজার", "ফেসবুক ফলোয়ার"], ["২০ আইটেম", "ভাইরাল কম্বোতে"]].map(([n, l]) => (
                <div key={l} className="px-4 first:pl-0">
                  <p className="font-display text-2xl font-extrabold text-leaf-deep md:text-3xl">{n}</p>
                  <p className="text-xs font-bold text-ink-soft">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="relative mx-auto max-w-[520px]">
              <div className="absolute -inset-3 rounded-[2.6rem] bg-gradient-to-br from-mango/50 via-berry/25 to-leaf/40 blur-xl" />
              <img src="/images/combo.webp" alt="নন্দ ফুড কম্বো প্যাকের জার" className="relative aspect-[4/4.4] w-full rounded-[2.4rem] object-cover shadow-lift sm:aspect-[4/3.4] lg:aspect-[4/4.2]" />
              <div className="floaty absolute -left-3 top-8 rounded-3xl bg-white/95 px-4 py-3 shadow-lift backdrop-blur md:-left-8">
                <p className="text-xs font-extrabold tracking-wide text-berry">ভাইরাল কম্বো</p>
                <p className="font-display text-lg font-extrabold text-leaf-deep">২০ আইটেম · ২ কেজি</p>
                <p className="text-sm font-bold text-mango-dark">{taka(viral.price)} <span className="text-xs text-ink-soft">(ডেমো দাম)</span></p>
              </div>
              <div className="absolute -bottom-5 right-4 rounded-3xl bg-leaf-deep px-5 py-3.5 text-cream shadow-lift">
                <p className="font-display text-base font-extrabold text-mango-pale">ক্যাশ অন ডেলিভারি</p>
                <p className="text-xs font-semibold text-cream/75">পণ্য হাতে পেয়ে টাকা দিন</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-leaf-deep py-3">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-base font-bold text-cream">{m}<span className="text-mango">✦</span></span>
          ))}
        </div>
      </div>

      {/* CATEGORY CIRCLES */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <SectionHead kicker="ক্যাটাগরি" title="কী খুঁজছেন আজ?" sub="কম্বো প্যাক থেকে শুরু করে প্রতিদিনের বীজ-বাদাম — সব এক জায়গায়।" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATS.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <Link href={`/category/${c.slug}`} className="group block text-center">
                <span className="relative mx-auto block h-32 w-32 overflow-hidden rounded-full shadow-card ring-4 ring-white transition duration-300 group-hover:-translate-y-1.5 group-hover:ring-mango md:h-40 md:w-40">
                  <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </span>
                <span className="mt-3 block font-display text-lg font-extrabold text-leaf-deep group-hover:text-mango-dark">{c.name}</span>
                <span className="text-xs font-bold tracking-[0.18em] text-ink-soft">{c.en.toUpperCase()}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMBO SPOTLIGHT — dark band */}
      <section className="relative overflow-hidden bg-leaf-darker">
        <div className="leaf-pattern absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead dark kicker="কম্বো প্যাক" title="এক প্যাকেই সম্পূর্ণ পুষ্টি" sub="আলাদা আলাদা কেনার ঝামেলা শেষ। পরিবারের জন্য, নিজের জন্য, কিংবা প্রিয়জনকে উপহার দিতে — কম্বোই সেরা।" />
            <p className="mb-8 hidden font-display text-7xl font-extrabold text-cream/10 md:mb-12 lg:block">COMBO</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {combos.map((p, i) => <Reveal key={p.slug} delay={i * 90}><ProductCard p={p} /></Reveal>)}
          </div>
          <Reveal className="mt-10 grid gap-4 rounded-[2rem] bg-cream/5 p-6 ring-1 ring-cream/15 md:grid-cols-3 md:p-8">
            {[["২.৫ কেজি", "প্রিমিয়াম কম্বো — ১০ আইটেম × ২৫০ গ্রাম"], ["৩ কেজি", "মেগা কম্বো — ১২ আইটেম × ২৫০ গ্রাম"], ["২ কেজি", "ভাইরাল কম্বো — ২০ আইটেম × ১০০ গ্রাম"]].map(([n, l]) => (
              <div key={l} className="text-center md:text-left">
                <p className="font-display text-4xl font-extrabold text-mango">{n}</p>
                <p className="mt-1 font-semibold text-cream/80">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* BEST SELLERS RAIL */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <SectionHead kicker="বেস্ট সেলার" title="সবচেয়ে বেশি যেগুলো যায়" sub="সব দাম ডেমো দাম — আসল দর অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে।" />
        <div className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-2">
          {best.map((p) => (
            <div key={p.slug} className="w-[270px] shrink-0 snap-start md:w-[310px]"><ProductCard p={p} /></div>
          ))}
        </div>
      </section>

      {/* VIRAL BAND */}
      <section className="mx-auto max-w-7xl px-4 pb-14 md:pb-20">
        <Reveal className="relative overflow-hidden rounded-[2.4rem] bg-gradient-to-br from-berry-deep via-berry to-mango-deep shadow-lift">
          <img src="/images/hero-nuts.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="relative grid items-center gap-8 p-8 md:grid-cols-[1.4fr_1fr] md:p-14">
            <div>
              <p className="font-bold tracking-[0.2em] text-white/80">ভাইরাল রিলের গল্প</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-white md:text-5xl">একটি রিল, ২১ লাখের বেশি ভিউ —<br />সেই কম্বোটাই এখন আপনার দরজায়</h2>
              <p className="mt-4 max-w-xl font-semibold text-white/85">২০টি আইটেমের প্রতিটির ১০০ গ্রাম করে মোট ২ কেজি। ১৯ হাজারের বেশি রিঅ্যাকশন আর সাড়ে ৫ হাজার কমেন্ট পাওয়া সেই প্যাক এখন অর্ডার করা যাচ্ছে সারা দেশ থেকে।</p>
              <Link href="/product/viral-combo-20" className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 font-extrabold text-berry-deep shadow-lift transition hover:-translate-y-0.5">ভাইরাল কম্বো অর্ডার করুন →</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              {[["২.১M", "ভিউ"], ["১৯.২K", "রিঅ্যাকশন"], ["৫.৪K", "কমেন্ট"], ["২০", "আইটেম এক প্যাকে"]].map(([n, l]) => (
                <div key={l} className="rounded-3xl bg-white/15 px-3 py-5 backdrop-blur">
                  <p className="font-display text-3xl font-extrabold text-white">{n}</p>
                  <p className="text-sm font-bold text-white/80">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* CATEGORY RAILS */}
      {[{ title: "প্রিমিয়াম বাদাম", kicker: "বাদাম", list: nuts, href: "/category/nuts" },
        { title: "বীজ ও সিড মিক্স", kicker: "বীজ", list: seeds, href: "/category/seeds" },
        { title: "শুকনো ফল ও খেজুর", kicker: "শুকনো ফল", list: dry, href: "/category/dry-fruit" }].map((r, idx) => (
        <section key={r.href} className={idx % 2 ? "bg-leaf-mist/70" : ""}>
          <div className="mx-auto max-w-7xl px-4 py-14 md:py-16">
            <div className="flex items-end justify-between gap-4">
              <SectionHead kicker={r.kicker} title={r.title} />
              <Link href={r.href} className="mb-8 hidden shrink-0 rounded-full border-2 border-leaf px-5 py-2.5 font-extrabold text-leaf transition hover:bg-leaf hover:text-cream md:mb-12 md:block">সব দেখুন →</Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {r.list.map((p, i) => <Reveal key={p.slug} delay={i * 80}><ProductCard p={p} /></Reveal>)}
            </div>
          </div>
        </section>
      ))}

      {/* GIFT */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="relative">
            <img src="/images/gift.webp" alt="উপহারের জন্য নাটস গিফট বক্স" loading="lazy" className="aspect-[4/3] w-full rounded-[2.4rem] object-cover shadow-card" />
            <span className="absolute left-5 top-5 rounded-full bg-berry px-4 py-1.5 font-extrabold text-white shadow">বিয়ের মৌসুমে সেরা উপহার</span>
          </Reveal>
          <Reveal delay={120}>
            <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-mango-dark"><span className="inline-block h-[2px] w-8 bg-mango" />উপহার</p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-leaf-deep md:text-5xl">মিষ্টির বদলে এবার<br />স্বাস্থ্যকর উপহার</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">বিয়ে, জন্মদিন কিংবা প্রিয়জনের বাসায় যাওয়া — জারে সাজানো প্রিমিয়াম বাদাম-শুকনো ফলের কম্বো এখন সবচেয়ে চিন্তাশীল উপহার। নন্দ ফুডের কম্বো প্যাক সরাসরি পৌঁছে যাবে প্রাপকের দরজায়, সারা বাংলাদেশে।</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/category/combo" className="rounded-full bg-berry px-7 py-3.5 font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-berry-deep">গিফট কম্বো দেখুন</Link>
              <a href={`tel:+88${PHONE1.replace("-", "")}`} className="rounded-full border-2 border-leaf/25 px-7 py-3.5 font-extrabold text-leaf-deep transition hover:border-mango">📞 {PHONE1}</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW TO ORDER — timeline */}
      <section className="bg-leaf-deep">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20">
          <SectionHead dark kicker="অর্ডারের নিয়ম" title="মাত্র তিন ধাপে অর্ডার" />
          <div className="relative grid gap-8 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-8 hidden border-t-2 border-dashed border-cream/25 md:block" />
            {[["১", "পণ্য বেছে কার্টে রাখুন", "কম্বো বা পছন্দের বাদাম-বীজ বেছে পরিমাণ ঠিক করুন।"],
              ["২", "WhatsApp-এ অর্ডার পাঠান", "চেকআউট করলেই অর্ডারের বিবরণ সরাসরি নন্দ ফুডের WhatsApp-এ যাবে; আসল দর ও ডেলিভারি চার্জ সেখানেই নিশ্চিত হবে।"],
              ["৩", "হাতে পেয়ে টাকা দিন", "সারা বাংলাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি — পণ্য বুঝে পেয়ে মূল্য পরিশোধ করুন।"]].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120} className="relative">
                <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full bg-mango font-display text-2xl font-extrabold text-leaf-darker shadow-lift">{n}</span>
                <h3 className="mt-4 font-display text-2xl font-bold text-cream">{t}</h3>
                <p className="mt-2 max-w-sm font-semibold leading-relaxed text-cream/75">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST + FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <SectionHead kicker="আস্থা" title="কেন নন্দ ফুড?" />
            <ul className="space-y-4">
              {[["ফ্রেশ ও প্রিমিয়াম কোয়ালিটি", "তাদের নিজেদের ঘোষণা অনুযায়ী প্রতিটি পণ্য ফ্রেশ ও প্রিমিয়াম মানের।"],
                ["সারা দেশে হোম ডেলিভারি", "কুমিল্লা থেকে সারা বাংলাদেশের যেকোনো ঠিকানায়।"],
                ["ক্যাশ অন ডেলিভারি", "আগে টাকা পাঠানোর ঝামেলা নেই — পণ্য হাতে পেয়ে পরিশোধ।"],
                ["ক্রেতাদের সুপারিশ", "ফেসবুক পেজে পাওয়া ৩টি রিভিউর সবগুলোই নন্দ ফুডকে সুপারিশ করেছে।"]].map(([t, d]) => (
                <li key={t} className="flex gap-3 rounded-3xl bg-white p-5 shadow-soft">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-leaf-pale font-extrabold text-leaf">✓</span>
                  <span><b className="block text-leaf-deep">{t}</b><span className="text-sm text-ink-soft">{d}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <SectionHead kicker="জিজ্ঞাসা" title="সাধারণ প্রশ্ন" />
            <div className="space-y-3">
              {[["দামগুলো কি আসল দাম?", "না — এই ওয়েবসাইটটি একটি ডেমো, তাই সব দামে \"ডেমো দাম\" লেখা আছে। নন্দ ফুডের আসল দর অর্ডারের সময় WhatsApp-এ নিশ্চিত করা হবে।"],
                ["ডেলিভারি চার্জ কত?", "তাদের পেজে নির্দিষ্ট ডেলিভারি চার্জ উল্লেখ নেই, তাই অর্ডারের সময় ঠিকানা অনুযায়ী জানিয়ে দেওয়া হবে।"],
                ["কীভাবে অর্ডার করব?", "কার্টে পণ্য রেখে চেকআউট করুন — বিবরণ WhatsApp-এ যাবে। অথবা সরাসরি কল/WhatsApp করুন: " + PHONE1 + "। Messenger-এও অর্ডার করা যায়।"],
                ["কম্বো প্যাক উপহার হিসেবে পাঠানো যাবে?", "হ্যাঁ, চেকআউটে প্রাপকের নাম-ঠিকানা দিলেই সরাসরি তার দরজায় পৌঁছে যাবে।"]].map(([q, a]) => (
                <details key={q} className="group rounded-3xl bg-white p-5 shadow-soft">
                  <summary className="cursor-pointer list-none font-display text-lg font-bold text-leaf-deep marker:hidden">{q}<span className="float-right text-mango-dark transition group-open:rotate-45">＋</span></summary>
                  <p className="mt-2 leading-relaxed text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:pb-24">
        <Reveal className="relative overflow-hidden rounded-[2.4rem] bg-leaf-darker px-6 py-14 text-center shadow-lift md:py-20">
          <div className="leaf-pattern absolute inset-0" />
          <div className="relative">
            <p className="font-bold tracking-[0.22em] text-mango">আপনার পুষ্টির সঙ্গী</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight text-cream md:text-5xl">আজই অর্ডার করুন,<br />পুষ্টি পৌঁছাক আপনার দরজায়</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="rounded-full bg-mango px-8 py-4 font-extrabold text-leaf-darker shadow-lift transition hover:-translate-y-0.5 hover:bg-mango-deep hover:text-white">পণ্য দেখুন →</Link>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-8 py-4 font-extrabold text-white shadow-soft transition hover:-translate-y-0.5">WhatsApp: {PHONE1}</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
