import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import LegalPage from "@/components/LegalPage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacy Policy — প্রাইভেসি পলিসি",
  description: "GeduShop কীভাবে আপনার তথ্য নেয়, ব্যবহার করে আর সুরক্ষিত রাখে। How GeduShop uses and protects your information.",
  alternates: alternatesFor("/privacy/"),
};

export default function PrivacyPage() {
  return (
    <LegalPage title={<T en="Privacy Policy">প্রাইভেসি পলিসি</T>}>
      <T
        en={
          <>
      <p className="text-xs font-semibold text-plum-400">Last updated: 26 September 2026</p>
      <p>We collect only the information needed to run the shop, fulfil orders, prevent abuse and support customers. We do not sell or rent personal information.</p>

      <div>
        <h2>What we collect</h2>
        <ul>
          <li>Your name, phone number and delivery address when you place an order</li>
          <li>Your email, only if you choose to provide it</li>
          <li>Order, payment-reference, cart and support-message details</li>
          <li>Device, browser, IP address and site-usage information</li>
        </ul>
      </div>

      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To process, confirm and deliver your orders</li>
          <li>To contact you about your order</li>
          <li>To improve our products and service</li>
          <li>To remember your orders on your device and protect order lookup from misuse</li>
          <li>With your consent, to measure advertising and site performance</li>
        </ul>
      </div>

      <div>
        <h2>Sharing</h2>
        <p>
          We disclose only what is necessary to providers that operate the store, host or protect the website,
          process or verify a payment, provide customer support, and deliver an order. This can include
          WooCommerce/WordPress, our hosting and security provider, GeduSuite, couriers and the payment channel you
          select. Analytics or advertising providers receive data only according to your cookie choice.
        </p>
      </div>

      <div>
        <h2>Cookies and device storage</h2>
        <p>
          Essential browser storage keeps your cart, consent choice and order history working. Optional analytics
          and advertising tools are not loaded until you consent. You can change that choice from Cookie settings
          in the footer. Saved order history can be cleared through your browser&apos;s site-data controls.
        </p>
      </div>

      <div>
        <h2>Abandoned checkout</h2>
        <p>
          If you enter a valid phone number and cart details at checkout but do not finish, we may securely save a
          limited checkout snapshot so our team can offer order help. The endpoint is rate-limited and the snapshot
          is not used to place an order automatically.
        </p>
      </div>

      <div>
        <h2>Retention and security</h2>
        <p>
          We retain records only as long as reasonably needed for fulfilment, support, accounting, fraud prevention
          and legal obligations. We use access controls, encrypted transport and abuse controls, but no online
          service can promise absolute security.
        </p>
      </div>

      <div>
        <h2>Your choices</h2>
        <p>
          You may ask us to access, correct or delete personal information we control, subject to records we must
          retain. Include your order number and the phone used for the order so we can verify the request.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>Questions or privacy requests? Email gedu.shop@gmail.com or use the Contact page. We may update this policy when our services change.</p>
      </div>
    </>
        }
      >
        <>
          <p className="text-xs font-semibold text-plum-400">সর্বশেষ আপডেট: ২৬ সেপ্টেম্বর ২০২৬</p>
          <p>দোকান চালাতে, অর্ডার পৌঁছে দিতে, অপব্যবহার ঠেকাতে আর আপনাকে সাহায্য করতে যতটুকু তথ্য দরকার, শুধু ততটুকুই নিই। আপনার ব্যক্তিগত তথ্য আমরা বিক্রি বা ভাড়া দিই না।</p>
          <div>
            <h2>কী কী তথ্য নিই</h2>
            <ul>
              <li>অর্ডার করার সময় আপনার নাম, মোবাইল নম্বর আর ঠিকানা</li>
              <li>ইমেইল, শুধু যদি আপনি দেন</li>
              <li>অর্ডার, পেমেন্টের রেফারেন্স, কার্ট আর আপনার পাঠানো মেসেজের তথ্য</li>
              <li>ডিভাইস, ব্রাউজার, আইপি ঠিকানা আর সাইট কীভাবে ব্যবহার হচ্ছে তার তথ্য</li>
            </ul>
          </div>
          <div>
            <h2>কেন ব্যবহার করি</h2>
            <ul>
              <li>অর্ডার নেওয়া, কনফার্ম করা আর পৌঁছে দেওয়ার জন্য</li>
              <li>অর্ডার নিয়ে আপনার সাথে যোগাযোগের জন্য</li>
              <li>পণ্য আর সেবা ভালো করার জন্য</li>
              <li>আপনার ডিভাইসে অর্ডার মনে রাখা আর অর্ডার খোঁজার সুবিধার অপব্যবহার ঠেকানোর জন্য</li>
              <li>আপনি সম্মতি দিলে, বিজ্ঞাপন আর সাইটের ফলাফল মাপার জন্য</li>
            </ul>
          </div>
          <div>
            <h2>কার সাথে শেয়ার করি</h2>
            <p>যারা দোকান ও ওয়েবসাইট চালাতে, সুরক্ষা দিতে, পেমেন্ট যাচাই করতে, সাহায্য করতে আর অর্ডার পৌঁছে দিতে কাজ করে, তাদের সাথে শুধু দরকারি তথ্যটুকু শেয়ার হয়। এর মধ্যে আছে WooCommerce/WordPress, হোস্টিং ও সিকিউরিটি সেবা, GeduSuite, কুরিয়ার আর আপনার বেছে নেওয়া পেমেন্ট মাধ্যম। অ্যানালিটিক্স বা বিজ্ঞাপনের সেবাগুলো শুধু আপনার কুকি সম্মতি অনুযায়ী তথ্য পায়।</p>
          </div>
          <div>
            <h2>কুকি ও ডিভাইসে রাখা তথ্য</h2>
            <p>আপনার কার্ট, সম্মতি আর অর্ডারের তালিকা ঠিক রাখতে ব্রাউজারে কিছু দরকারি তথ্য রাখা হয়। অ্যানালিটিক্স আর বিজ্ঞাপনের টুল আপনি সম্মতি না দিলে চালু হয় না। পেজের নিচের দিকে &quot;কুকি&quot; থেকে যেকোনো সময় এই সিদ্ধান্ত বদলাতে পারবেন।</p>
          </div>
          <div>
            <h2>অর্ডার শেষ না করলে</h2>
            <p>চেকআউটে সঠিক মোবাইল নম্বর আর কার্টের তথ্য দিয়ে অর্ডার শেষ না করলে, আমরা সেই তথ্যের একটি ছোট অংশ নিরাপদে রাখতে পারি, যাতে আমাদের টিম আপনাকে অর্ডারে সাহায্য করতে পারে। এই তথ্য দিয়ে নিজে থেকে কোনো অর্ডার হয় না।</p>
          </div>
          <div>
            <h2>কত দিন রাখি, কীভাবে সুরক্ষা দিই</h2>
            <p>অর্ডার, সাহায্য, হিসাব, প্রতারণা ঠেকানো আর আইনের প্রয়োজনে যত দিন দরকার, তত দিনই তথ্য রাখি। এনক্রিপ্টেড সংযোগ আর সীমিত অ্যাক্সেস ব্যবহার করি, তবে অনলাইনে কোনো সেবাই শতভাগ নিরাপত্তার নিশ্চয়তা দিতে পারে না।</p>
          </div>
          <div>
            <h2>আপনি যা করতে পারেন</h2>
            <p>আপনার তথ্য দেখতে, ঠিক করতে বা মুছে ফেলতে বলতে পারেন, তবে যে রেকর্ড রাখা আমাদের জন্য বাধ্যতামূলক সেগুলো ছাড়া। যাচাইয়ের জন্য অর্ডার নম্বর আর অর্ডারের মোবাইল নম্বর দিন।</p>
          </div>
          <div>
            <h2>যোগাযোগ</h2>
            <p>প্রাইভেসি নিয়ে কিছু জানতে বা অনুরোধ করতে gedu.shop@gmail.com-এ লিখুন বা &quot;যোগাযোগ&quot; পেজ দেখুন। সেবায় বদল এলে এই পলিসিও আপডেট হতে পারে।</p>
          </div>
        </>
      </T>
    </LegalPage>
  );
}
