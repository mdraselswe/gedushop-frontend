import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "GeduShop — Baby Toys, Kids Clothes & Essentials in Bangladesh", template: "%s | GeduShop" },
  description: "Shop baby toys, kids clothes, feeding items and learning toys at GeduShop. Cash on delivery all over Bangladesh.",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return children;
}
