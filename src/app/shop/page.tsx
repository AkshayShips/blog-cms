import type { Metadata } from "next";
import Link from "next/link";
import { ShopList } from "@/components/ShopList";
import { AMAZON_TAG } from "@/lib/shop/amazon";
import { PRODUCTS } from "@/lib/shop/products";

export const metadata: Metadata = {
  title: "Shop Dog and Cat Health and Care Products",
  description: `${PRODUCTS.length} dog and cat food, grooming, dental, first aid and care products, with what to check before you buy.`,
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <main className="shop w-full">
      <ShopList
        products={PRODUCTS}
        note={
          <p className="rounded-2xl bg-mist p-4 text-sm">
            {AMAZON_TAG ? "As an Amazon Associate we earn from qualifying purchases. " : ""}
            We have not tested these products and no vet has reviewed this list. It is not medical advice. Ask your vet
            before using any treatment, parasite product or supplement. See our{" "}
            <Link href="/affiliate-disclosure" className="underline">affiliate disclosure</Link>.
          </p>
        }
      />
    </main>
  );
}
