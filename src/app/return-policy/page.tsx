import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import LegalPage from "@/components/LegalPage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Return & Refund Policy — রিটার্ন ও টাকা ফেরতের নিয়ম",
  description:
    "GeduShop-এ কখন পণ্য ফেরত দেওয়া যায়, কী প্রমাণ লাগে, আর কীভাবে পণ্য বদল বা টাকা ফেরত পাবেন। Return eligibility, evidence and refunds.",
  alternates: alternatesFor("/return-policy/"),
};

export default function ReturnPolicyPage() {
  return (
    <LegalPage title={<T en="Return &amp; Refund Policy">রিটার্ন ও টাকা ফেরতের নিয়ম</T>}>
      <T
        en={
          <>
      <p className="text-xs font-semibold text-plum-400">Last updated: 26 September 2026</p>
      <p>
        We carefully check and pack every order. If there is a genuine problem with your delivery, we&apos;ll review
        your claim and help with a suitable solution.
      </p>

      <div>
        <h2>Problems you can claim for</h2>
        <ul>
          <li>A product shown in your order is missing from the parcel</li>
          <li>You received fewer items than the quantity you ordered</li>
          <li>You received the wrong product, size, colour or variation</li>
          <li>The product arrived broken, damaged, defective or not working</li>
        </ul>
      </div>

      <div>
        <h2>Video proof is required for every claim</h2>
        <p>
          To help us verify what happened, you must provide a complete, clear and continuous unboxing video for any
          claim. Start recording before opening the parcel and do not pause, cut or edit the video.
        </p>
        <ul>
          <li>Show the parcel&apos;s shipping label and all sides of the sealed package</li>
          <li>Record the full opening of the parcel in one continuous shot</li>
          <li>Show every item received and count the quantities clearly</li>
          <li>Clearly show any wrong, missing, damaged, broken or defective product</li>
          <li>If relevant, record the product&apos;s first test or use so the fault can be seen</li>
        </ul>
        <p>
          Photos or a video recorded after the parcel has already been opened are not sufficient on their own. We
          may be unable to approve a claim if the complete unboxing video is missing, unclear, paused or edited.
        </p>
      </div>

      <div>
        <h2>How to submit a claim</h2>
        <p>
          Contact us within 3 days of delivery on WhatsApp or by phone. Send your order number, a short description
          of the problem and the complete video proof. Keep the product unused, with all accessories, tags, free
          gifts and original packaging, until we finish reviewing your claim.
        </p>
      </div>

      <div>
        <h2>Verification and resolution</h2>
        <p>
          We&apos;ll review the video, order details and the returned product where necessary. Once the claim is
          verified, we may replace the affected product, send the missing quantity or issue a refund, depending on
          the problem and product availability.
        </p>
      </div>

      <div>
        <h2>Return shipping</h2>
        <p>
          Contact us and receive return instructions before sending anything. For a verified wrong, missing,
          damaged or defective item caused by us or the delivery process, GeduShop will arrange or cover the
          reasonable return/replacement delivery cost. An unapproved shipment or an ineligible return may remain
          the customer&apos;s responsibility.
        </p>
      </div>

      <div>
        <h2>Combos and partial claims</h2>
        <p>
          If only one item in a combo or multi-item order has a verified problem, we may replace or refund the
          affected item rather than the complete order. Any linked free gift or promotional benefit may need to be
          returned when the whole qualifying purchase is refunded.
        </p>
      </div>

      <div>
        <h2>Refunds</h2>
        <p>
          Approved refunds are sent via bKash or Nagad after any required return is received and checked. Refunds
          are normally processed within 3–7 working days.
        </p>
      </div>

      <div>
        <h2>Not eligible</h2>
        <ul>
          <li>Claims without complete, clear and continuous video proof</li>
          <li>Used, washed, altered or customer-damaged items</li>
          <li>Items returned without their original packaging, accessories, tags or free gifts</li>
          <li>Requests made after 3 days of delivery</li>
          <li>Change-of-mind requests where the correct, undamaged product was delivered</li>
          <li>Opened hygiene-sensitive or personalised items, unless they arrived wrong, damaged or defective</li>
        </ul>
      </div>

      <div>
        <h2>Need another review?</h2>
        <p>If you disagree with a claim decision, reply with your order number and the reason. We will review the available evidence again and explain the outcome.</p>
      </div>
    </>
        }
      >
        <>
          <p className="text-xs font-semibold text-plum-400">সর্বশেষ আপডেট: ২৬ সেপ্টেম্বর ২০২৬</p>
          <p>আপনার অর্ডারে সমস্যা হলে আমাদের জানান। আমরা বিষয়টি যাচাই করে সমাধানে সাহায্য করব।</p>
          <div>
            <h2>কোন সমস্যায় দাবি করা যাবে</h2>
            <ul>
              <li>অর্ডারের কোনো পণ্য পার্সেলে নেই</li>
              <li>যত পিস অর্ডার করেছেন, তার চেয়ে কম পেয়েছেন</li>
              <li>ভুল পণ্য, সাইজ, রং বা ধরন পেয়েছেন</li>
              <li>পণ্য ভাঙা, নষ্ট বা চলছে না</li>
            </ul>
          </div>
          <div>
            <h2>যেকোনো দাবির জন্য ভিডিও লাগবে</h2>
            <p>কী হয়েছে তা যাচাই করতে পার্সেল খোলার পুরো, পরিষ্কার ও একটানা ভিডিও লাগবে। পার্সেল খোলার আগেই ভিডিও শুরু করুন, মাঝে থামাবেন না, কাটবেন না বা এডিট করবেন না।</p>
            <ul className="mt-2">
              <li>পার্সেলের লেবেল আর সিল করা প্যাকেটের সব দিক দেখান</li>
              <li>পার্সেল খোলা পুরোটা এক টানে রেকর্ড করুন</li>
              <li>যা যা পেয়েছেন সব দেখিয়ে পরিষ্কারভাবে গুনে দেখান</li>
              <li>ভুল, কম, ভাঙা বা নষ্ট পণ্যটি পরিষ্কার করে দেখান</li>
              <li>দরকার হলে প্রথমবার চালিয়ে বা ব্যবহার করে সমস্যাটি রেকর্ড করুন</li>
            </ul>
            <p className="mt-2">পার্সেল খোলার পরে তোলা ছবি বা ভিডিও একা যথেষ্ট নয়। পুরো ভিডিও না থাকলে, অস্পষ্ট হলে, থামানো বা এডিট করা হলে দাবি মঞ্জুর নাও হতে পারে।</p>
          </div>
          <div>
            <h2>কীভাবে দাবি করবেন</h2>
            <p>ডেলিভারির ৩ দিনের মধ্যে হোয়াটসঅ্যাপে বা ফোনে জানান। অর্ডার নম্বর, সমস্যার ছোট বিবরণ আর পুরো ভিডিও পাঠান। যাচাই শেষ না হওয়া পর্যন্ত পণ্যটি ব্যবহার করবেন না, সব এক্সেসরিজ, ট্যাগ, ফ্রি উপহার আর আসল প্যাকেট রেখে দিন।</p>
          </div>
          <div>
            <h2>যাচাই ও সমাধান</h2>
            <p>আমরা আপনার অর্ডার আর ভিডিও দেখে সিদ্ধান্ত জানাব। দাবি যাচাই হলে, সমস্যা আর স্টক অনুযায়ী পণ্য বদলে দিতে পারি, কম পড়া পণ্য পাঠাতে পারি বা টাকা ফেরত দিতে পারি।</p>
          </div>
          <div>
            <h2>ফেরত পাঠানোর খরচ</h2>
            <p>কিছু পাঠানোর আগে আমাদের সাথে কথা বলে নিয়ম জেনে নিন। ভুল, কম, ভাঙা বা নষ্ট পণ্য যাচাই হলে, আর সমস্যাটা আমাদের বা ডেলিভারির কারণে হলে, ফেরত বা বদলের যুক্তিসঙ্গত খরচ GeduShop দেবে বা ব্যবস্থা করবে। না জানিয়ে পাঠানো বা শর্তের বাইরের রিটার্নের খরচ আপনার হতে পারে।</p>
          </div>
          <div>
            <h2>কম্বো বা একাধিক পণ্যের অর্ডার</h2>
            <p>কম্বো বা একাধিক পণ্যের অর্ডারে শুধু একটিতে সমস্যা হলে, পুরো অর্ডার নয়, ওই পণ্যটিই বদলে দেওয়া বা তার টাকা ফেরত দেওয়া হতে পারে। পুরো কেনাকাটার টাকা ফেরত দিলে সাথে পাওয়া ফ্রি উপহারও ফেরত দিতে হতে পারে।</p>
          </div>
          <div>
            <h2>টাকা ফেরত</h2>
            <p>মঞ্জুর হলে, দরকারি রিটার্ন হাতে পেয়ে দেখার পর বিকাশ বা নগদে টাকা ফেরত দেওয়া হয়। সাধারণত ৩-৭ কর্মদিবস লাগে।</p>
          </div>
          <div>
            <h2>যেসব ক্ষেত্রে রিটার্ন হবে না</h2>
            <ul>
              <li>পুরো, পরিষ্কার ও একটানা ভিডিও না থাকলে</li>
              <li>পণ্য ব্যবহার করা, ধোয়া, বদলানো বা ক্রেতার হাতে নষ্ট হলে</li>
              <li>আসল প্যাকেট, এক্সেসরিজ, ট্যাগ বা ফ্রি উপহার ছাড়া ফেরত দিলে</li>
              <li>ডেলিভারির ৩ দিন পরে জানালে</li>
              <li>সঠিক ও ভালো পণ্য পেয়ে মত বদলালে</li>
              <li>স্বাস্থ্যবিধির কারণে স্পর্শকাতর বা নিজের জন্য বানানো পণ্য খুলে ফেললে, যদি না সেটি ভুল, ভাঙা বা নষ্ট আসে</li>
            </ul>
          </div>
          <div>
            <h2>আবার যাচাই চান?</h2>
            <p>সিদ্ধান্তের সাথে একমত না হলে অর্ডার নম্বর আর কারণ লিখে জানান। আমরা প্রমাণ আবার দেখে ফলাফল ব্যাখ্যা করব।</p>
          </div>
        </>
      </T>
    </LegalPage>
  );
}
