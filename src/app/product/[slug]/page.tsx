import { notFound } from "next/navigation";
import { PRODUCTS, bySlug } from "@/lib/data";
import ProductClient from "./client";
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  return { title: p ? `${p.name} — নন্দ ফুড` : "পণ্য", description: p?.short };
}
export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p) notFound();
  return <ProductClient slug={params.slug} />;
}
