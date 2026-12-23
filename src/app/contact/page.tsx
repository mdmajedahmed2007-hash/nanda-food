"use client";
import { useState } from "react";
import { Reveal, SectionHead } from "@/components/ui";
import { WA, PHONE1, FB } from "@/lib/data";

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", topic: "পণ্য সম্পর্কে জানতে চাই", msg: "" });
  const send = () => {
    const ref = "NF-MSG-" + Math.floor(1000 + Math.random() * 9000);
    const text = `আসসালামু আলাইকুম, নন্দ ফুড। (${ref})\nবিষয়: ${f.topic}\nনাম: ${f.name || "-"}\nমোবাইল: ${f.phone || "-"}\nবার্তা: ${f.msg || "-"}\n(ডেমো ওয়েবসাইট থেকে)`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank");
  };
  const input = "w-full rounded-2xl border-2 border-leaf/15 bg-white px-4 py-3 font-semibold";
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      <SectionHead kicker="যোগাযোগ" title="কথা বলুন নন্দ ফুডের সঙ্গে" sub="কম্বো প্যাক, উপহারের অর্ডার বা যেকোনো পণ্যের তথ্য — WhatsApp-এ বার্তা পাঠালেই সরাসরি তাদের কাছে যাবে।" />
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="rounded-[2rem] bg-white p-6 shadow-card md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1 block font-bold text-leaf-deep">আপনার নাম</span>
                <input className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="নাম লিখুন" /></label>
              <label className="block"><span className="mb-1 block font-bold text-leaf-deep">মোবাইল নম্বর</span>
                <input className={input} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="01XXXXXXXXX" inputMode="tel" /></label>
            </div>
            <label className="mt-4 block"><span className="mb-1 block font-bold text-leaf-deep">বিষয়</span>
              <select className={input} value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
                {["পণ্য সম্পর্কে জানতে চাই", "কম্বো প্যাক অর্ডার", "উপহার হিসেবে পাঠাতে চাই", "ডেলিভারি সম্পর্কে", "অন্য কিছু"].map((t) => <option key={t}>{t}</option>)}
              </select></label>
            <label className="mt-4 block"><span className="mb-1 block font-bold text-leaf-deep">বার্তা</span>
              <textarea className={input} rows={4} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} placeholder="আপনার প্রশ্ন বা অর্ডারের বিবরণ লিখুন…" /></label>
            <button onClick={send} className="mt-6 w-full rounded-full bg-[#25D366] py-4 font-extrabold text-white shadow-soft transition hover:brightness-95">WhatsApp-এ বার্তা পাঠান →</button>
            <p className="mt-3 text-center text-sm font-semibold text-ink-soft">বার্তাটি সরাসরি নন্দ ফুডের WhatsApp নম্বরে ({PHONE1}) যাবে।</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[2rem] bg-leaf-deep text-cream shadow-card">
            <img src="/images/gift.webp" alt="নন্দ ফুড গিফট কম্বো" loading="lazy" className="aspect-[16/8] w-full object-cover" />
            <div className="p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold text-mango-pale">সরাসরি যোগাযোগ</h3>
              <ul className="mt-4 space-y-3 font-semibold text-cream/85">
                <li>📍 কুমিল্লা, বাংলাদেশ</li>
                <li>📞 <a className="font-bold text-mango hover:text-mango-pale" href={`tel:+88${PHONE1.replace("-", "")}`}>{PHONE1}</a> (কল ও WhatsApp)</li>
                <li>💬 Facebook Messenger-এও অর্ডার করা যায়</li>
                <li>🚚 সারা বাংলাদেশে হোম ডেলিভারি · ক্যাশ অন ডেলিভারি</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 font-extrabold text-white">WhatsApp</a>
                <a href={FB} target="_blank" rel="noreferrer" className="rounded-full bg-cream px-6 py-3 font-extrabold text-leaf-deep">Facebook পেজ</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
