import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "অর্ডার করুন",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-4">
      <h1 className="font-heading text-3xl font-bold text-plum-900"><T en="Complete your order">অর্ডার সম্পন্ন করুন</T></h1>
      <p className="mt-1 text-sm text-plum-600"><T en="Pay only when it reaches you.">পণ্য হাতে পেয়ে তারপর দাম দিন।</T></p>
      <CheckoutForm />
    </div>
  );
}
