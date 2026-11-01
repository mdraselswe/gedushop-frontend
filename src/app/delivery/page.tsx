import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import LegalPage from "@/components/LegalPage";
import { DeliveryChargesList } from "@/components/DeliverySettingsCopy";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Delivery Across Bangladesh — সারা দেশে ডেলিভারি",
  description: "GeduShop-এর ডেলিভারি চার্জ, কত দিন লাগে আর ক্যাশ অন ডেলিভারির তথ্য, ঢাকা ও সারা বাংলাদেশের জন্য। Delivery charges and times for Dhaka and all of Bangladesh.",
  alternates: alternatesFor("/delivery/"),
};

export default function DeliveryPage() {
  return (
    <LegalPage title={<T en="Delivery">ডেলিভারি</T>}>
      <T
        en={
          <>
      <p>We deliver across Bangladesh. Cash on Delivery is available, and another payment option may appear at checkout when enabled.</p>

      <div>
        <h2>Delivery charges</h2>
        <DeliveryChargesList />
      </div>

      <div>
        <h2>Delivery time</h2>
        <ul>
          <li>Inside Dhaka: 1–2 working days</li>
          <li>Outside Dhaka: 3–5 working days</li>
        </ul>
        <p className="mt-2">We call to confirm every order before dispatch, so please keep your phone reachable.</p>
      </div>

      <div>
        <h2>Payment</h2>
        <p>For Cash on Delivery, please keep the exact amount ready. If you select bKash, follow only the number and instructions displayed at checkout and keep the transaction reference.</p>
      </div>

      <div>
        <h2>Delays and address changes</h2>
        <p>Times are estimates and can be affected by holidays, weather, courier coverage or an unreachable phone. Contact us before dispatch if an address needs to change; a change after dispatch may not be possible.</p>
      </div>
    </>
        }
      >
        <>
          <p>আমরা সারা বাংলাদেশে ডেলিভারি দিই। পণ্য হাতে পেয়ে দাম দিতে পারবেন। অন্য কোনো উপায় চালু থাকলে অর্ডারের সময় দেখতে পাবেন।</p>
          <div>
            <h2>ডেলিভারি চার্জ</h2>
            <DeliveryChargesList />
          </div>
          <div>
            <h2>কত দিন লাগে</h2>
            <ul>
              <li>ঢাকার ভেতরে: ১-২ কর্মদিবস</li>
              <li>ঢাকার বাইরে: ৩-৫ কর্মদিবস</li>
            </ul>
            <p className="mt-2">পাঠানোর আগে আমরা প্রতিটি অর্ডার কল করে কনফার্ম করি, তাই ফোনটি খোলা রাখুন।</p>
          </div>
          <div>
            <h2>দাম দেওয়া</h2>
            <p>ক্যাশ অন ডেলিভারিতে ঠিক টাকাটা হাতে রাখলে সুবিধা হয়। বিকাশে দিলে শুধু অর্ডারের সময় দেখানো নম্বরে পাঠান, আর Transaction ID রেখে দিন।</p>
          </div>
          <div>
            <h2>দেরি হলে বা ঠিকানা বদলাতে চাইলে</h2>
            <p>এই সময়গুলো আনুমানিক। ছুটি, আবহাওয়া, কুরিয়ারের সীমা বা ফোনে না পাওয়া গেলে দেরি হতে পারে। ঠিকানা বদলাতে হলে পার্সেল পাঠানোর আগেই জানান, পাঠানোর পর হয়তো আর বদলানো যাবে না।</p>
          </div>
        </>
      </T>
    </LegalPage>
  );
}
