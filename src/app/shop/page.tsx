import type { Metadata } from "next";
import Link from "next/link";
import { ShopList } from "@/components/ShopList";
import { AMAZON_TAG } from "@/lib/shop/amazon";
import { PRODUCTS } from "@/lib/shop/products";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop Dog and Cat Health and Care Products",
  description: `${PRODUCTS.length} dog and cat food, grooming, dental, first aid and care products, with what to check before you buy.`,
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.1] tracking-tight">
        Shop pet health and care
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        {PRODUCTS.length} products for dogs and cats, with what each one is for and what to check first. Prices change
        often, so you see the current one on Amazon.
      </p>
      <p className="mt-5 max-w-3xl rounded-2xl bg-mist p-4 text-sm">
        {AMAZON_TAG ? "As an Amazon Associate we earn from qualifying purchases. " : ""}
        We have not tested these products and no vet has reviewed this list. It is not medical advice. Ask your vet
        before using any treatment, parasite product or supplement. See our{" "}
        <Link href="/affiliate-disclosure" className="underline">affiliate disclosure</Link>.
      </p>
      <ShopList products={PRODUCTS} />
    </main>
  );
}
