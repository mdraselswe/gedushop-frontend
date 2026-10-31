import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-4">
      <h1 lang="bn" className="font-heading text-3xl font-bold text-plum-900">অর্ডার সম্পন্ন করুন</h1>
      <p lang="bn" className="mt-1 text-sm text-plum-600">পণ্য হাতে পেয়ে তারপর দাম দিন।</p>
      <CheckoutForm />
    </div>
  );
}
