import { Suspense } from "react";
import { Catalog } from "@/components/catalog";
import ShopInner from "./inner";
export const metadata = { title: "সব পণ্য — নন্দ ফুড" };
export default function Shop() {
  return (
    <>
      <section className="bg-leaf-deep">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <p className="text-sm font-bold tracking-wide text-mango">সব পণ্য</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-cream md:text-5xl">সব পণ্য এক জায়গায়</h1>
          <p className="mt-3 max-w-2xl text-cream/80">কম্বো প্যাক, প্রিমিয়াম বাদাম, বীজ, শুকনো ফল, মধু ও হেলথ ফুড। সব দাম ডেমো দাম — আসল দর অর্ডারের সময় WhatsApp-এ নিশ্চিত হবে।</p>
        </div>
      </section>
      <Suspense fallback={<Catalog />}><ShopInner /></Suspense>
    </>
  );
}
