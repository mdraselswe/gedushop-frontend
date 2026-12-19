export type GuideSection = {
  heading: string;
  enHeading: string;
  text: string[];
  en: string[];
  items?: string[];
  enItems?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  enTitle: string;
  description: string;
  enDescription: string;
  published: string;
  sections: GuideSection[];
  /** Category slugs the guide leads on to. */
  categories: string[];
};

// Written for parents choosing what to buy. Keep medical and safety lines general, and
// name no product feature here that the catalog does not state.
export const GUIDES: Guide[] = [
  {
    slug: "toys-by-age",
    title: "বয়স অনুযায়ী বাচ্চার খেলনা: কোন বয়সে কোন খেলনা ভালো",
    enTitle: "Toys by age: which toy suits your child",
    description: "নবজাতক থেকে ৬ বছরের বেশি বয়সের বাচ্চার জন্য কোন খেলনা মানানসই, আর কেনার আগে কী কী দেখবেন, সহজ ভাষায় জেনে নিন।",
    enDescription: "Which toys suit a child from birth to six and up, and what to check before you buy, in plain language.",
    published: "2026-11-01",
    categories: ["toys", "education"],
    sections: [
      {
        heading: "নবজাতক থেকে ৬ মাস",
        enHeading: "Birth to 6 months",
        text: ["এই বয়সে বাবু দেখে, শোনে আর ছুঁয়ে শেখে। হালকা ঝুমঝুমি, নরম খেলনা আর উজ্জ্বল রঙের জিনিস ওর নজর কাড়ে। খেলনাটি যেন বাবুর হাতে ধরার মতো হালকা হয়।"],
        en: ["Babies this age learn by looking, listening and touching. Light rattles, soft toys and bright colours catch their attention. Choose toys light enough for a tiny hand."],
      },
      {
        heading: "৬ থেকে ১২ মাস",
        enHeading: "6 to 12 months",
        text: ["বাবু এখন সবকিছু মুখে দেয়, হাতে নিয়ে ঝাঁকায় আর ফেলে দেয়। তাই শক্তপোক্ত, ধোয়া যায় এমন আর বড় আকারের খেলনা বেছে নিন। স্ট্যাকিং কাপ আর বড় ব্লক এই বয়সে ভালো চলে।"],
        en: ["Everything now goes in the mouth, gets shaken and gets dropped. Pick sturdy, washable, large toys. Stacking cups and big blocks work well at this age."],
      },
      {
        heading: "১ থেকে ৩ বছর",
        enHeading: "1 to 3 years",
        text: ["হাঁটা আর কথা বলা শুরুর এই সময়ে ঠেলে নেওয়ার খেলনা, বড় ব্লক, সহজ পাজল আর গাড়ি বাচ্চাকে ব্যস্ত রাখে। ছোট টুকরো আছে এমন খেলনা থেকে এই বয়সে দূরে থাকুন, কারণ গলায় আটকে যেতে পারে।"],
        en: ["As children start walking and talking, push toys, big blocks, simple puzzles and cars keep them busy. Avoid toys with small parts at this age, as they can be a choking hazard."],
      },
      {
        heading: "৩ থেকে ৬ বছর",
        enHeading: "3 to 6 years",
        text: ["এই বয়সে কল্পনা বাড়ে। পুতুল, রান্নাঘরের খেলনা, ম্যাগনেটিক ব্লক, আঁকার সেট আর অক্ষর শেখার খেলনা ভালো কাজে দেয়। ম্যাগনেটের খেলনা হলে দেখে নিন চুম্বকগুলো ভেতরে শক্ত করে আটকানো কি না।"],
        en: ["Imagination grows at this age. Dolls, play kitchens, magnetic blocks, drawing sets and letter toys are all good choices. With magnetic toys, check that the magnets are firmly sealed inside."],
      },
      {
        heading: "৬ বছরের বেশি",
        enHeading: "Six and up",
        text: ["এখন বাচ্চা নিয়ম মেনে খেলতে পারে আর জিনিস বানাতে ভালোবাসে। বড় পাজল, বিল্ডিং সেট, খেলাধুলার জিনিস আর স্টেশনারি সেট এই বয়সে পছন্দের হয়।"],
        en: ["Children can now follow rules and love to build things. Bigger puzzles, building sets, sports gear and stationery sets are popular at this age."],
      },
      {
        heading: "কেনার আগে যা দেখবেন",
        enHeading: "What to check before you buy",
        text: ["খেলনার দাম বা রঙের আগে এই কয়েকটি জিনিস মিলিয়ে নিন:"],
        en: ["Before price or colour, check these few things:"],
        items: ["মোড়কে বা বিবরণে লেখা বয়স", "খুলে আসতে পারে এমন ছোট টুকরো", "ধারালো কোনা বা লম্বা দড়ি", "ব্যাটারির ঢাকনা শক্ত করে আটকানো কি না", "ধোয়া আর পরিষ্কার করা যায় কি না"],
        enItems: ["The age stated on the pack or in the description", "Small parts that could come loose", "Sharp edges or long cords", "A battery cover that fastens securely", "Whether it can be washed and cleaned"],
      },
    ],
  },
  {
    slug: "newborn-checklist",
    title: "নবজাতকের জন্য কী কী কিনবেন: নতুন বাবা-মায়ের তালিকা",
    enTitle: "Newborn checklist: what new parents need to buy",
    description: "নতুন বাবুর জন্য পোশাক, খাওয়ানো, ঘুম আর গোসলের কোন জিনিসগুলো সত্যিই দরকার, তার একটি সহজ তালিকা।",
    enDescription: "A simple list of the clothes, feeding, sleep and bath items a new baby really needs.",
    published: "2026-11-01",
    categories: ["baby-clothing", "feeding-nursing", "nursery-bedding", "skincare-bath"],
    sections: [
      {
        heading: "শুরুতে কম কিনুন",
        enHeading: "Start with less",
        text: ["বাবু খুব দ্রুত বড় হয়, আর উপহারেও অনেক কিছু আসে। তাই প্রথমেই সব কিনে ফেলবেন না। নিচের দরকারি জিনিসগুলো হাতে রাখুন, বাকিটা প্রয়োজন বুঝে কিনুন।"],
        en: ["Babies grow fast and gifts arrive too, so there is no need to buy everything at once. Keep the essentials below ready and add the rest as you need it."],
      },
      {
        heading: "পোশাক",
        enHeading: "Clothes",
        text: ["নরম সুতি কাপড় নবজাতকের ত্বকের জন্য আরামদায়ক। সামনে খোলা যায় এমন জামা পরাতে সহজ হয়।"],
        en: ["Soft cotton is comfortable on newborn skin. Clothes that open at the front are easier to put on."],
        items: ["সুতি জামা বা রম্পার", "ঠান্ডার জন্য টুপি ও মোজা", "নরম কাঁথা বা তোয়ালে", "ডায়াপার"],
        enItems: ["Cotton tops or rompers", "A hat and socks for cool weather", "Soft wraps or towels", "Diapers"],
      },
      {
        heading: "খাওয়ানো",
        enHeading: "Feeding",
        text: ["বুকের দুধ খাওয়ালেও কিছু জিনিস কাজে লাগে। বোতল ব্যবহার করলে প্রতিবার ভালো করে পরিষ্কার করুন। খাওয়ানো নিয়ে কোনো প্রশ্ন থাকলে ডাক্তারের পরামর্শ নিন।"],
        en: ["A few items help even if you breastfeed. If you use bottles, clean them well each time. Ask your doctor if you have any questions about feeding."],
        items: ["ফিডিং বোতল (প্রয়োজন হলে)", "বোতল পরিষ্কারের ব্রাশ", "বিব বা ছোট রুমাল"],
        enItems: ["Feeding bottles, if you need them", "A bottle brush", "Bibs or small cloths"],
      },
      {
        heading: "ঘুম",
        enHeading: "Sleep",
        text: ["বাবুকে চিত করে শোয়ান, আর বিছানা রাখুন সমান ও শক্ত। ঘুমের জায়গায় বালিশ, ভারী কাঁথা আর নরম খেলনা না রাখাই নিরাপদ।"],
        en: ["Lay your baby on their back on a flat, firm surface. It is safest to keep pillows, heavy blankets and soft toys out of the sleep space."],
        items: ["বাবুর বিছানা বা ম্যাট", "মশারি", "হালকা কাঁথা"],
        enItems: ["A baby bed or mat", "A mosquito net", "A light wrap"],
      },
      {
        heading: "গোসল ও যত্ন",
        enHeading: "Bath and care",
        text: ["গোসলের পানি হাতে পরীক্ষা করে নিন, আর বাবুকে এক মুহূর্তের জন্যও একা রাখবেন না। নতুন কোনো পণ্য ব্যবহারের আগে উপাদান দেখে নিন।"],
        en: ["Test the water with your hand, and never leave your baby alone in the bath, even for a moment. Check the ingredients before using any new product."],
        items: ["ছোট গোসলের গামলা", "নরম তোয়ালে", "নখ কাটার সেট", "রিন্সার কাপ"],
        enItems: ["A small bath tub", "A soft towel", "A nail care set", "A rinse cup"],
      },
    ],
  },
  {
    slug: "birthday-gift-ideas",
    title: "বাচ্চার জন্মদিনের গিফট: বয়স অনুযায়ী উপহারের আইডিয়া",
    enTitle: "Birthday gift ideas for kids, by age",
    description: "১ থেকে ১০ বছরের বাচ্চার জন্মদিনে কী উপহার দেবেন, কীভাবে বাজেটে ভালো গিফট বাছবেন, তার সহজ আইডিয়া।",
    enDescription: "Easy ideas for what to give a child aged one to ten, and how to choose a good gift on a budget.",
    published: "2026-11-01",
    categories: ["gift-box", "toys", "party", "combo-offers"],
    sections: [
      {
        heading: "আগে বাচ্চাটিকে ভাবুন",
        enHeading: "Think about the child first",
        text: ["দামি উপহারই সেরা উপহার নয়। বাচ্চাটির বয়স কত, আর সে কী নিয়ে খেলতে ভালোবাসে, সেটা জানলেই অর্ধেক কাজ হয়ে যায়। সন্দেহ থাকলে বাবা-মায়ের কাছে জেনে নিন তার কাছে আগে থেকে কী কী আছে।"],
        en: ["The most expensive gift is not always the best. Knowing the child's age and what they love to play with does half the work. If unsure, ask the parents what the child already has."],
      },
      {
        heading: "১ থেকে ২ বছর",
        enHeading: "1 to 2 years",
        text: ["বড় ব্লক, ঠেলে নেওয়ার খেলনা, শব্দ করা খেলনা আর মোটা পাতার ছবির বই ভালো উপহার। ছোট টুকরো আছে এমন কিছু এড়িয়ে চলুন।"],
        en: ["Big blocks, push toys, toys that make sounds and sturdy picture books make good gifts. Avoid anything with small parts."],
      },
      {
        heading: "৩ থেকে ৫ বছর",
        enHeading: "3 to 5 years",
        text: ["রং করার সেট, পুতুল, গাড়ি, সহজ পাজল আর ম্যাগনেটিক ব্লক এই বয়সে খুব পছন্দের। পছন্দের কার্টুনের জিনিস হলে তো কথাই নেই।"],
        en: ["Colouring sets, dolls, cars, easy puzzles and magnetic blocks are favourites at this age, especially with a favourite cartoon on them."],
      },
      {
        heading: "৬ থেকে ১০ বছর",
        enHeading: "6 to 10 years",
        text: ["স্টেশনারি সেট, স্কুল ব্যাগ, বিল্ডিং সেট, খেলাধুলার জিনিস আর বড় পাজল ভালো চলে। এই বয়সে বাচ্চার নিজের পছন্দ থাকে, তাই আগে একটু জেনে নিন।"],
        en: ["Stationery sets, school bags, building sets, sports gear and bigger puzzles go down well. Children have their own tastes by now, so ask first."],
      },
      {
        heading: "কম বাজেটে ভালো গিফট",
        enHeading: "Good gifts on a small budget",
        text: ["কয়েকটি ছোট জিনিস একসাথে দিলে উপহারটি বড় দেখায়। গিফট বক্স বা কম্বো নিলে আলাদা করে সাজানোর ঝামেলাও থাকে না। অনুষ্ঠানের কয়েক দিন আগে অর্ডার করুন, যাতে সময়মতো হাতে পান।"],
        en: ["Several small items together make a gift feel bigger. A gift box or combo also saves you wrapping it yourself. Order a few days before the event so it arrives on time."],
      },
    ],
  },
  {
    slug: "choosing-baby-clothes",
    title: "বাচ্চার পোশাক কেনার নিয়ম: কাপড়, মাপ আর আরাম",
    enTitle: "How to choose baby clothes: fabric, size and comfort",
    description: "অনলাইনে বেবি ড্রেস কেনার আগে কাপড়, মাপ আর আবহাওয়া কীভাবে দেখবেন, যাতে বাবুর আরাম হয় আর জামা ঠিকমতো লাগে।",
    enDescription: "How to judge fabric, size and season before buying baby clothes online, so they fit and feel comfortable.",
    published: "2026-11-01",
    categories: ["baby-clothing", "clothings"],
    sections: [
      {
        heading: "কাপড়",
        enHeading: "Fabric",
        text: ["বাংলাদেশের গরম আবহাওয়ায় সুতি কাপড় সবচেয়ে আরামের, কারণ এতে বাতাস চলাচল করে আর ঘাম শুষে নেয়। ভেতরের সেলাই নরম কি না দেখে নিন, আর খসখসে লেস বা শক্ত লেবেল থাকলে সেগুলো ত্বকে লাগতে পারে।"],
        en: ["In Bangladesh's warm weather cotton is the most comfortable, as it breathes and absorbs sweat. Check that the inside seams are soft, as rough lace or stiff labels can rub the skin."],
      },
      {
        heading: "মাপ",
        enHeading: "Size",
        text: ["একই বয়সের সব বাচ্চার মাপ এক হয় না, তাই শুধু বয়স না দেখে উচ্চতা আর ওজনও মিলিয়ে নিন। অনলাইনে কেনার সময় ঘরের একটি মানানসই জামা মেপে পণ্যের মাপের সাথে মিলিয়ে নিলে ভুল কম হয়। বাবু দ্রুত বড় হয়, তাই এক সাইজ বড় নেওয়া অনেক সময় ভালো।"],
        en: ["Children of the same age differ in size, so check height and weight as well as age. When buying online, measure a well-fitting item at home and compare it with the listed size. Babies grow fast, so one size up is often sensible."],
      },
      {
        heading: "পরানোর সুবিধা",
        enHeading: "Easy to put on",
        text: ["সামনে বোতাম বা স্ন্যাপ থাকলে পরানো আর ডায়াপার বদলানো সহজ হয়। গলার কাছে লম্বা ফিতা বা ঢিলা বোতাম আছে এমন জামা এড়িয়ে চলুন।"],
        en: ["Front buttons or snaps make dressing and diaper changes easier. Avoid clothes with long ties at the neck or loose buttons."],
      },
      {
        heading: "প্রথমবার ধোয়া",
        enHeading: "The first wash",
        text: ["নতুন জামা পরানোর আগে একবার ধুয়ে নিন। হালকা ডিটারজেন্ট ব্যবহার করুন, আর ভালো করে পানিতে ধুয়ে রোদে শুকান।"],
        en: ["Wash new clothes once before use. Use a mild detergent, rinse well and dry them in the sun."],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((guide) => guide.slug === slug);

/** The guides that lead on to a category, newest list order first. */
export const guidesForCategory = (slug: string) => GUIDES.filter((guide) => guide.categories.includes(slug));

/** Visible byline for a guide: who wrote it and when, in both languages. */
export const GUIDE_AUTHOR = { bn: "GeduShop টিম", en: "GeduShop Team" };

export function guideDateLabel(published: string): { bn: string; en: string } {
  const date = new Date(`${published}T00:00:00Z`);
  return {
    bn: new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date),
    en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date),
  };
}
