import Link from "next/link";
import { Reveal, SectionHead } from "@/components/ui";
import { WA, PHONE1 } from "@/lib/data";
export const metadata = { title: "আমাদের কথা — নন্দ ফুড", description: "আপনার পুষ্টির সঙ্গী নন্দ ফুড — কুমিল্লা থেকে প্রিমিয়াম বাদাম, কম্বো প্যাক ও হেলথ ফুড সারা বাংলাদেশে।" };
export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-leaf-darker">
        <img src="/images/combo.webp" alt="নন্দ ফুড কম্বো জার" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-leaf-darker/95 via-leaf-darker/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <p className="font-bold tracking-[0.22em] text-mango">আমাদের কথা</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-extrabold leading-tight text-cream md:text-6xl">আপনার পুষ্টির সঙ্গী<br /><span className="text-mango">নন্দ ফুড</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/85">কুমিল্লা থেকে শুরু করে আজ সারা বাংলাদেশের ঘরে ঘরে — প্রিমিয়াম বাদাম, বীজ, শুকনো ফল, খেজুর, মধু আর বিখ্যাত কম্বো প্যাক নিয়ে নন্দ ফুড প্রতিদিনের পুষ্টির সঙ্গী।</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/hero-nuts.webp" alt="মিক্সড নাটস" loading="lazy" className="aspect-[3/4] w-full rounded-[1.8rem] object-cover shadow-card" />
              <img src="/images/honey.webp" alt="মধুর জার" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-[1.8rem] object-cover shadow-card" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHead kicker="গল্প" title="একটি রিল থেকে সারা দেশে" />
            <div className="space-y-4 leading-relaxed text-ink-soft">
              <p>নন্দ ফুডের ফেসবুক পেজে এখন <b className="text-leaf-deep">১৫ হাজার ফলোয়ার</b>, আর প্রতিদিনই নতুন পণ্য ও অফারের পোস্ট আসে। তাদের ২০ আইটেমের কম্বো প্যাকের একটি রিলই দেখেছে <b className="text-leaf-deep">২১ লাখের বেশি মানুষ</b> — পেয়েছে ১৯ হাজারের বেশি রিঅ্যাকশন আর সাড়ে ৫ হাজার কমেন্ট।</p>
              <p>তাদের মূল কথা একটাই: <b className="text-leaf-deep">ফ্রেশ ও প্রিমিয়াম কোয়ালিটি</b>। কাজু, কাঠবাদাম, আখরোট, পেস্তা থেকে শুরু করে কুমড়ো বীজ, চিয়া, আজওয়া-মেডজুল খেজুর, তিন ফল, মধু, ওটস, পিনাট বাটার ও প্রোটিন পাউডার — পুষ্টির সবকিছুই এক জায়গায়।</p>
              <p>সবচেয়ে জনপ্রিয় তাদের <b className="text-leaf-deep">কম্বো প্যাক</b>: ১০ আইটেমের ২.৫ কেজি প্রিমিয়াম কম্বো, ১২ আইটেমের মেগা কম্বো, সিগনেচার কম্বো আর ২০ আইটেমের ভাইরাল কম্বো। পরিবারের জন্য যেমন, বিয়ে-উৎসবে স্বাস্থ্যকর উপহার হিসেবেও তেমনই জনপ্রিয়।</p>
              <p>কুমিল্লা থেকে <b className="text-leaf-deep">সারা বাংলাদেশে হোম ডেলিভারি</b> ও <b className="text-leaf-deep">ক্যাশ অন ডেলিভারি</b> সুবিধায় অর্ডার করা যায় WhatsApp ({PHONE1}), কল কিংবা Facebook Messenger-এ।</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/category/combo" className="rounded-full bg-leaf px-7 py-3.5 font-extrabold text-cream shadow-soft transition hover:bg-leaf-deep">কম্বো প্যাক দেখুন</Link>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-7 py-3.5 font-extrabold text-white shadow-soft">WhatsApp করুন</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-leaf-deep">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 text-center md:grid-cols-4">
          {[["২.১M+", "ভাইরাল রিলের ভিউ"], ["১৫ হাজার", "ফেসবুক ফলোয়ার"], ["২০ আইটেম", "ভাইরাল কম্বোতে"], ["কুমিল্লা", "আমাদের অবস্থান"]].map(([n, l], i) => (
            <Reveal key={l} delay={i * 90}>
              <p className="font-display text-4xl font-extrabold text-mango md:text-5xl">{n}</p>
              <p className="mt-1 font-bold text-cream/80">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <SectionHead kicker="প্রতিশ্রুতি" title="যা আমরা মেনে চলি" />
        <div className="grid gap-5 md:grid-cols-3">
          {[["🌿", "ফ্রেশ ও প্রিমিয়াম কোয়ালিটি", "প্রতিটি পণ্যের মান নিয়ে আপস নয় — এটাই নন্দ ফুডের নিজের ঘোষণা।"],
            ["🚚", "সারা দেশে হোম ডেলিভারি", "কুমিল্লা থেকে বাংলাদেশের যেকোনো প্রান্তে পৌঁছে যাবে আপনার অর্ডার।"],
            ["💵", "ক্যাশ অন ডেলিভারি", "আগে টাকা পাঠানোর ঝামেলা নেই — পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।"]].map(([icon, t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <div className="h-full rounded-[2rem] bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <p className="text-4xl">{icon}</p>
                <h3 className="mt-3 font-display text-2xl font-bold text-leaf-deep">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 rounded-3xl bg-mango-pale/70 p-5 text-sm font-semibold text-ink-soft ring-1 ring-mango/30">
          নোট: এটি একটি ডেমো ওয়েবসাইট। এখানকার দামগুলো ডেমো দাম এবং ছবিগুলো স্টক ফটো — নন্দ ফুডের আসল দাম ও নিজের ছবি বসালে এটি পূর্ণাঙ্গ অনলাইন দোকান হিসেবে চালু করা যাবে।
        </p>
      </section>
    </>
  );
}
