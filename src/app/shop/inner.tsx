"use client";
import { useSearchParams } from "next/navigation";
import { Catalog } from "@/components/catalog";
export default function ShopInner() {
  const sp = useSearchParams();
  return <Catalog initialQ={sp.get("q") || ""} />;
}
