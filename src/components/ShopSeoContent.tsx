import Link from "@/components/Link";
import { AGE_GROUPS } from "@/lib/ages";
import { categoryLabel } from "@/lib/categoryLabels";
import { GUIDES } from "@/lib/guides";
import { T } from "@/lib/i18n";
import type { StoreCategory } from "@/lib/types";

/**
 * Descriptive copy under the shop grid, following the category-page pattern
 * (CategorySeoContent): what the shop sells, how delivery/payment work, and
 * crawlable links on to categories, age hubs and guides. Shown only on the
 * unfiltered shop page — search/filter views are noindexed and should not
 * carry duplicate copy.
 */
export default function ShopSeoContent({ categories }: { categories: StoreCategory[] }) {
  const topCategories = categories.filter((c) => c.slug !== "uncategorized").slice(0, 8);

  return (
    <section className="fancy-surface rounded-2xl p-5 md:p-6">
      <h2 className="font-heading text-lg font-bold text-plum-800">
        <T en="Baby products and kids toys in Bangladesh">বাংলাদেশে বেবি পণ্য ও বাচ্চাদের খেলনা</T>
      </h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-plum-600">
        <p>
          <T en="GeduShop is a Bangladeshi online shop for baby items, kids toys (babuder khelna), children's clothing, feeding essentials and educational toys — from newborns to older children. Every product page shows the price in taka, the recommended age and whether it is in stock, so you can choose with confidence.">
            GeduShop বাংলাদেশের একটি অনলাইন বেবি শপ। এখানে পাবেন বাচ্চাদের খেলনা, বেবি ড্রেস, খাওয়ানোর জিনিস আর শিক্ষামূলক খেলনা — নবজাতক থেকে বড় বাচ্চাদের জন্য। প্রতিটি পণ্যের পেজে দাম, মানানসই বয়স আর স্টক আছে কি না লেখা থাকে, তাই বুঝেশুনে কিনতে পারবেন।
          </T>
        </p>
        <p>
          <T en="Order from home and pay cash on delivery anywhere in Bangladesh. Delivery is ৳80 inside Dhaka and ৳120 outside Dhaka, and free on orders of ৳1,500 or more. If a wrong or broken product arrives, let us know within 3 days.">
            ঘরে বসে অর্ডার করুন, সারা বাংলাদেশে ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে দাম দিন। ঢাকায় ডেলিভারি চার্জ ৳৮০, ঢাকার বাইরে ৳১২০, আর ৳১,৫০০ বা তার বেশি অর্ডারে ডেলিভারি ফ্রি। ভুল বা ভাঙা পণ্য এলে ৩ দিনের মধ্যে জানান।
          </T>
        </p>
      </div>

      <h2 className="mt-4 font-heading text-base font-bold text-plum-800"><T en="Shop by category">ক্যাটাগরি অনুযায়ী দেখুন</T></h2>
      <ul className="mt-2 flex flex-wrap gap-2 text-sm">
        {topCategories.map((category) => (
          <li key={category.id}>
            <Link href={`/category/${category.slug}/`} className="inline-flex min-h-11 items-center rounded-full bg-coral-50 px-4 font-bold text-coral-700 hover:bg-coral-100">
              <T en={category.name}>{categoryLabel(category)}</T>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-4 font-heading text-base font-bold text-plum-800"><T en="Shop by age">বয়স অনুযায়ী দেখুন</T></h2>
      <ul className="mt-2 flex flex-wrap gap-2 text-sm">
        {AGE_GROUPS.map((group) => (
          <li key={group.slug}>
            <Link href={`/age/${group.slug}/`} className="inline-flex min-h-11 items-center rounded-full bg-coral-50 px-4 font-bold text-coral-700 hover:bg-coral-100">
              <T en={group.en}>{group.label}</T>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-4 font-heading text-base font-bold text-plum-800"><T en="Helpful guides">কাজের গাইড</T></h2>
      <ul className="mt-2 space-y-1 text-sm">
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guide/${guide.slug}/`} className="inline-block py-1 font-bold text-coral-700 underline underline-offset-2 hover:text-coral-600">
              <T en={guide.enTitle}>{guide.title}</T>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
