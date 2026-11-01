import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আমার পছন্দের তালিকা",
  robots: { index: false, follow: false },
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
