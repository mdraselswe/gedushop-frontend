import Link from "@/components/Link";
import { AGE_GROUPS } from "@/lib/ages";
import { guidesForCategory } from "@/lib/guides";
import { T } from "@/lib/i18n";

type Section = { heading: string; text: string[]; enHeading: string; en: string[] };

const content: Record<string, Section> = {
  "accessories-jewelry": {
    heading: "বাচ্চাদের এক্সেসরিজ ও গয়না",
    text: ["হেয়ার ক্লিপ, ব্যান্ড আর ছোট গয়নায় বাচ্চার সাজ পূর্ণ হয়। খুব ছোট বাচ্চাদের জন্য ছোট টুকরো আছে এমন গয়না এড়িয়ে চলুন, আর পরানোর সময় পাশে থাকুন।"],
    enHeading: "Kids accessories and jewelry",
    en: ["Hair clips, bands and small pieces of jewelry complete an outfit. Avoid pieces with small parts for very young children, and stay close while they wear them."],
  },
  clothings: {
    heading: "বাচ্চাদের জামাকাপড় কেনার আগে",
    text: ["গরমে সুতি আর উৎসবে একটু জমকালো পোশাক বেছে নিন। অনলাইনে অর্ডারের আগে বয়সের সাথে উচ্চতা আর মাপও মিলিয়ে নিন।"],
    enHeading: "Before you buy kids clothing",
    en: ["Pick cotton for hot days and something brighter for celebrations. Before ordering online, check height and measurements as well as age."],
  },
  sports: {
    heading: "বাচ্চাদের খেলাধুলার জিনিস",
    text: ["বাইরে খেলা বাচ্চার শরীর আর মন দুটোকেই সতেজ রাখে। বয়স আর উচ্চতা অনুযায়ী জিনিস বেছে নিন, আর খেলার সময় বড় কেউ পাশে থাকুন।"],
    enHeading: "Kids sports and outdoor play",
    en: ["Playing outside keeps body and mind fresh. Choose gear for your child's age and height, and have an adult nearby during play."],
  },
  toys: {
    heading: "বাচ্চাদের খেলনা কেনার আগে যা দেখবেন",
    text: [
      "ছোট বাবুদের খেলনা (babuder khelna) কেনার সময় বয়স, উপাদান আর নিরাপত্তা আগে দেখুন। GeduShop-এ নবজাতক থেকে বড় বাচ্চাদের জন্য নানা রকম খেলনা আছে: মিউজিক্যাল টয়, পুতুল, গাড়ি আর শেখার খেলনা।",
      "পণ্যের পেজে বিবরণ আর দাম দেখে ঘরে বসেই অর্ডার করুন। সারা বাংলাদেশে ক্যাশ অন ডেলিভারিতে হাতে পেয়ে দাম দিন।",
    ],
    enHeading: "Choosing toys for your child",
    en: [
      "When buying a toy, check the age, material and safety first. GeduShop has toys for newborns through to older children: musical toys, dolls, cars and learning toys.",
      "See the details and price on each product page and order from home. Pay on delivery anywhere in Bangladesh.",
    ],
  },
  education: {
    heading: "খেলতে খেলতে শেখার জিনিস",
    text: [
      "কথা বলা বই, লেখার প্যাড আর পাজল বাচ্চার ভাষা ও বুদ্ধি বাড়াতে কাজে দেয়। খেলতে খেলতে শেখার মতো এমন অনেক কিছু এখানে পাবেন।",
      "প্রতিটি পণ্যের পেজে ব্যবহারের নিয়ম আর মানানসই বয়স লেখা আছে, দেখে নিয়ে আপনার সোনামণির জন্য বেছে নিন।",
    ],
    enHeading: "Learning through play",
    en: [
      "Talking books, writing pads and puzzles help build language and thinking. You will find plenty of ways to learn through play here.",
      "Each product page lists how to use it and the suitable age, so you can choose the right one for your child.",
    ],
  },
  "baby-clothing": {
    heading: "বাবুর আরামের জামাকাপড়",
    text: [
      "নবজাতক আর ছোট বাবুর নরম ত্বকে সুতি কাপড়ই সবচেয়ে আরামের। আমাদের কাছে আছে বেবি ড্রেস, রম্পার, প্রতিদিন পরার সেট আর পার্টির পোশাক।",
      "সাইজ আর কাপড়ের তথ্য দেখে সঠিক মাপটি অর্ডার করুন। সারা দেশে ক্যাশ অন ডেলিভারিতে পৌঁছে দিই।",
    ],
    enHeading: "Comfortable clothes for your baby",
    en: [
      "Soft cotton is the most comfortable choice for a newborn's delicate skin. We have baby dresses, rompers, everyday sets and party wear.",
      "Check the size and fabric details, then order the right fit. We deliver nationwide with cash on delivery.",
    ],
  },
  "feeding-nursing": {
    heading: "বাবুকে খাওয়ানোর দরকারি জিনিস",
    text: [
      "বাবুর খাওয়ার সময়টা সহজ করতে সিলিকন বাটি, ফিডিং চামচ, পানির কাপ আর ফিডিং বোতল দেখুন। উপাদানের তথ্য পণ্যের পেজে দেওয়া আছে।",
      "প্রথম খাবার শুরু করার সময় হোক বা প্রতিদিনের খাওয়া, দরকারি জিনিসগুলো সাশ্রয়ী দামে অর্ডার করুন।",
    ],
    enHeading: "Feeding essentials for your baby",
    en: [
      "Make mealtimes easier with silicone bowls, feeding spoons, water cups and feeding bottles. Material details are on each product page.",
      "Whether you are starting solids or feeding every day, order what you need at a fair price.",
    ],
  },
  "school-stationery-supplies": {
    heading: "স্কুল আর পড়ার জিনিস",
    text: [
      "কার্টুনের স্টেশনারি সেট, জেল পেন, রঙিন খাতা আর স্কুলের জিনিস পেলে বাচ্চার পড়ায় আগ্রহ বাড়ে। কুমি, মাই মেলোডির মতো থিমের গিফট প্যাকও পাবেন।",
      "স্কুল, বাড়ির কাজ বা উপহারের জন্য পছন্দের স্টেশনারি বেছে নিন।",
    ],
    enHeading: "School and study supplies",
    en: [
      "Cartoon stationery sets, gel pens, colourful notebooks and school kits make studying more fun. You will also find themed gift packs.",
      "Pick your favourites for school, homework or as a gift.",
    ],
  },
  "nursery-bedding": {
    heading: "বাবুর আরামের ঘুমের জন্য",
    text: [
      "ভালো ঘুমের জন্য নরম বিছানা, মশারি আর নার্সারির জিনিস দরকার। পণ্যের পেজে উপাদান আর মাপ দেখে বেছে নিন।",
      "নিরাপদ ঘুমের নিয়ম মেনে চলুন, আর প্রস্তুতকারকের নির্দেশনা অনুযায়ী ব্যবহার করুন।",
    ],
    enHeading: "For comfortable baby sleep",
    en: [
      "Good sleep needs soft bedding, mosquito nets and nursery items. Check the material and size on each product page.",
      "Always follow safe sleep guidance and use each item as the manufacturer instructs.",
    ],
  },
  "health-safety": {
    heading: "বাবুর স্বাস্থ্য আর সুরক্ষা",
    text: [
      "প্রতিদিনের যত্ন আর সুরক্ষার জন্য গ্রুমিং ও হেলথ কেয়ার কিট দেখুন। ব্যবহারের নিয়ম আর উপাদান ভালো করে দেখে অর্ডার করুন।",
      "এগুলো নিয়মিত যত্নের জন্য। বাবুর শরীর খারাপ হলে অবশ্যই ডাক্তারের পরামর্শ নিন।",
    ],
    enHeading: "Baby health and safety",
    en: [
      "See grooming and health care kits for everyday care and safety. Read the instructions and materials before ordering.",
      "These are for routine care. If your baby is unwell, please see a doctor.",
    ],
  },
  "skincare-bath": {
    heading: "বাবুর গোসলের জিনিস",
    text: ["গোসলের সময়টা সহজ আর মজার করতে রিন্সার কাপ, বাথ টয় আর নরম বাথ এক্সেসরিজ দেখুন। বাবুর ত্বকের কথা ভেবে উপাদান দেখে অর্ডার করুন।"],
    enHeading: "Baby bath essentials",
    en: ["Make bath time easier and more fun with rinse cups, bath toys and soft accessories. Check the materials with your baby's skin in mind."],
  },
  "strollers-carriers": {
    heading: "বেবি স্ট্রলার ও ক্যারিয়ার",
    text: ["বাইরে যাওয়ার সময় বাবুর আরাম আর নিরাপত্তার জন্য মানানসই স্ট্রলার বা ক্যারিয়ার বেছে নিন। কত ওজন নিতে পারে আর সেফটি বেল্টের তথ্য প্রতিটি পেজে আছে।"],
    enHeading: "Baby strollers and carriers",
    en: ["Choose a stroller or carrier that keeps your baby comfortable and safe when you go out. Weight limits and safety belt details are on each page."],
  },
  party: {
    heading: "জন্মদিন আর পার্টির জিনিস",
    text: ["বাবুর জন্মদিন বা পারিবারিক অনুষ্ঠান সাজাতে থিম ডেকোরেশন আর পার্টির জিনিস দেখুন। অনুষ্ঠানের কয়েক দিন আগেই অর্ডার করে রাখুন, যাতে সময়মতো হাতে পান।"],
    enHeading: "Birthday and party supplies",
    en: ["Decorate a birthday or family event with themed decorations and party items. Order a few days ahead so everything arrives on time."],
  },
  "gift-box": {
    heading: "বাচ্চাদের গিফট বক্স",
    text: ["জন্মদিন, নতুন বাবুর আগমন বা যেকোনো খুশির দিনে দেওয়ার মতো গিফট বক্স বেছে নিন। সুন্দর প্যাকেটে দরকারি জিনিস একসাথে পাবেন।"],
    enHeading: "Gift boxes for kids",
    en: ["Choose a gift box for a birthday, a new arrival or any happy occasion, with useful items together in a lovely package."],
  },
  "combo-offers": {
    heading: "কম্বো অফার: একসাথে কিনলে দাম কম",
    text: ["দরকারি কয়েকটি পণ্য একসাথে কিনলে দাম কম পড়ে। খেলনা, স্টেশনারি আর খাওয়ানোর জিনিসের কম্বোগুলো দেখে নিন।"],
    enHeading: "Combo offers: pay less together",
    en: ["Buying several useful items together costs less. See the combos of toys, stationery and feeding items."],
  },
};

export default function CategorySeoContent({ slug }: { slug: string }) {
  const section = content[slug];
  const guides = guidesForCategory(slug);
  if (!section && !guides.length) return null;

  return (
    <section className="fancy-surface rounded-2xl p-5 md:p-6">
      {section && (
        <>
          <h2 className="font-heading text-lg font-bold text-plum-800"><T en={section.enHeading}>{section.heading}</T></h2>
          <div className="mt-2 space-y-2 text-sm leading-relaxed text-plum-600">
            {section.text.map((paragraph, i) => <p key={paragraph}><T en={section.en[i]}>{paragraph}</T></p>)}
          </div>
        </>
      )}
      {slug === "toys" && (
        <>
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
        </>
      )}
      {guides.length > 0 && (
        <>
          <h2 className="mt-4 font-heading text-base font-bold text-plum-800"><T en="Helpful guides">কাজের গাইড</T></h2>
          <ul className="mt-2 space-y-1 text-sm">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guide/${guide.slug}/`} className="inline-block py-1 font-bold text-coral-700 underline underline-offset-2 hover:text-coral-600">
                  <T en={guide.enTitle}>{guide.title}</T>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
