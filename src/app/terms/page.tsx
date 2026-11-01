import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import LegalPage from "@/components/LegalPage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Terms of Service — শর্তাবলি",
  description: "GeduShop-এ অর্ডার, দাম, ডেলিভারি, রিটার্ন আর ওয়েবসাইট ব্যবহারের শর্ত। Terms for ordering, pricing, delivery and returns.",
  alternates: alternatesFor("/terms/"),
};

export default function TermsPage() {
  return (
    <LegalPage title={<T en="Terms of Service">শর্তাবলি</T>}>
      <T
        en={
          <>
      <p className="text-xs font-semibold text-plum-400">Last updated: 26 September 2026</p>
      <p>By ordering from GeduShop you agree to the terms below.</p>

      <div>
        <h2>Orders</h2>
        <ul>
          <li>Placing an order is an offer to buy; we confirm it by phone before dispatch</li>
          <li>We may cancel an order if an item is out of stock or details can&apos;t be verified</li>
          <li>Payment options shown at checkout apply to that order</li>
          <li>You are responsible for giving accurate contact and delivery details</li>
        </ul>
      </div>

      <div>
        <h2>Payment</h2>
        <p>
          Cash on Delivery and, when enabled, bKash may be offered at checkout. A bKash order is accepted only after
          its transaction reference and payment are verified. Never send money to a number not displayed in the
          checkout payment instructions.
        </p>
      </div>

      <div>
        <h2>Delivery and failed delivery</h2>
        <p>
          Delivery estimates are not guarantees and may change because of courier, weather, holiday or address
          conditions. Delivery fees are shown before order submission. Repeatedly refusing confirmed orders may
          affect whether we can offer the same payment method on a later order.
        </p>
      </div>

      <div>
        <h2>Pricing</h2>
        <p>
          Prices are in Bangladeshi Taka and include applicable charges. Delivery charges are shown at checkout.
          We try to keep prices and product details accurate, but errors may occasionally occur.
        </p>
      </div>

      <div>
        <h2>Cancellation</h2>
        <p>You can request cancellation before dispatch by contacting us on WhatsApp or phone. Once handed to the courier, cancellation may no longer be possible.</p>
      </div>

      <div>
        <h2>Returns and refunds</h2>
        <p>Eligibility, evidence, return shipping and refund handling follow our Return &amp; Refund Policy, which forms part of these terms.</p>
      </div>

      <div>
        <h2>Product information and promotions</h2>
        <p>
          Colours can vary by screen and packaging may be updated by a manufacturer. Age, material and usage notes
          should be reviewed before use. Coupons, free delivery and promotional prices may have eligibility, stock
          or time limits and cannot be exchanged for cash.
        </p>
      </div>

      <div>
        <h2>Website use</h2>
        <p>
          Do not attempt to disrupt the site, automate abusive requests, access another customer&apos;s order or submit
          false information. To the extent allowed by law, GeduShop is not responsible for indirect loss or for a
          delay outside our reasonable control. Nothing here removes rights that applicable law gives a customer.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>For questions, complaints or a copy of the terms applying to an order, reach us at gedu.shop@gmail.com. We may update these terms for future orders; the date above shows the latest version.</p>
      </div>
    </>
        }
      >
        <>
          <p className="text-xs font-semibold text-plum-400">সর্বশেষ আপডেট: ২৬ সেপ্টেম্বর ২০২৬</p>
          <p>GeduShop থেকে অর্ডার করলে আপনি নিচের শর্তগুলোতে সম্মত হচ্ছেন।</p>
          <div>
            <h2>অর্ডার</h2>
            <ul>
              <li>অর্ডার করা মানে কেনার প্রস্তাব দেওয়া, পাঠানোর আগে আমরা ফোনে কনফার্ম করি</li>
              <li>পণ্য স্টকে না থাকলে বা তথ্য যাচাই করা না গেলে আমরা অর্ডার বাতিল করতে পারি</li>
              <li>অর্ডারের সময় যে পেমেন্ট উপায় দেখানো হয়, সেই অর্ডারে সেগুলোই চলবে</li>
              <li>সঠিক ফোন নম্বর আর ঠিকানা দেওয়া আপনার দায়িত্ব</li>
            </ul>
          </div>
          <div>
            <h2>দাম দেওয়া</h2>
            <p>ক্যাশ অন ডেলিভারি আছে, আর চালু থাকলে বিকাশেও দেওয়া যায়। বিকাশের অর্ডার Transaction ID আর টাকা যাচাই হওয়ার পরই নেওয়া হয়। অর্ডারের সময় দেখানো নম্বর ছাড়া অন্য কোনো নম্বরে টাকা পাঠাবেন না।</p>
          </div>
          <div>
            <h2>ডেলিভারি ও ডেলিভারি না নিলে</h2>
            <p>ডেলিভারির সময় আনুমানিক, কুরিয়ার, আবহাওয়া, ছুটি বা ঠিকানার কারণে বদলাতে পারে। অর্ডার করার আগেই ডেলিভারি চার্জ দেখানো হয়। বারবার কনফার্ম করা অর্ডার না নিলে পরের অর্ডারে একই পেমেন্ট সুবিধা নাও দেওয়া হতে পারে।</p>
          </div>
          <div>
            <h2>দাম</h2>
            <p>সব দাম বাংলাদেশি টাকায়, প্রযোজ্য চার্জসহ। ডেলিভারি চার্জ অর্ডারের সময় দেখানো হয়। আমরা দাম আর পণ্যের তথ্য ঠিক রাখার চেষ্টা করি, তবে মাঝে মাঝে ভুল হতে পারে।</p>
          </div>
          <div>
            <h2>অর্ডার বাতিল</h2>
            <p>পাঠানোর আগে হোয়াটসঅ্যাপে বা ফোনে জানালে অর্ডার বাতিল করা যায়। কুরিয়ারে চলে গেলে হয়তো আর সম্ভব হবে না।</p>
          </div>
          <div>
            <h2>রিটার্ন ও টাকা ফেরত</h2>
            <p>কোন ক্ষেত্রে রিটার্ন হবে, কী প্রমাণ লাগবে, ফেরত পাঠানো আর টাকা ফেরতের নিয়ম আমাদের রিটার্ন পলিসিতে আছে। সেটিও এই শর্তাবলির অংশ।</p>
          </div>
          <div>
            <h2>পণ্যের তথ্য ও অফার</h2>
            <p>স্ক্রিনভেদে রং একটু আলাদা লাগতে পারে, আর প্রস্তুতকারক প্যাকেট বদলাতে পারে। ব্যবহারের আগে বয়স, উপাদান আর নিয়ম দেখে নিন। কুপন, ফ্রি ডেলিভারি আর অফারের দামে শর্ত, স্টক বা সময়সীমা থাকতে পারে, এগুলো টাকায় বদলানো যায় না।</p>
          </div>
          <div>
            <h2>ওয়েবসাইট ব্যবহার</h2>
            <p>সাইটের ক্ষতি করা, অপব্যবহার করা বা ভুল তথ্য দেওয়া যাবে না। আইন যতটুকু অনুমতি দেয়, ততটুকু পর্যন্ত পরোক্ষ ক্ষতি বা আমাদের নিয়ন্ত্রণের বাইরের দেরির জন্য GeduShop দায়ী নয়। আইন ক্রেতাকে যে অধিকার দেয়, এখানকার কিছুই তা কেড়ে নেয় না।</p>
          </div>
          <div>
            <h2>যোগাযোগ</h2>
            <p>প্রশ্ন, অভিযোগ বা আপনার অর্ডারে প্রযোজ্য শর্তের কপির জন্য gedu.shop@gmail.com-এ লিখুন। পরের অর্ডারের জন্য এই শর্ত বদলাতে পারে, ওপরের তারিখ দেখে বুঝবেন কোনটি সর্বশেষ।</p>
          </div>
        </>
      </T>
    </LegalPage>
  );
}
