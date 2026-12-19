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
  /** Extra internal links (age hubs, other guides, shop) shown under the guide. */
  links?: { href: string; bn: string; en: string }[];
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

  {
    slug: "newborn-essentials-budget",
    title: "নবজাতকের দরকারি জিনিসের বাজেট: কত টাকায় কী কিনবেন",
    enTitle: "Newborn essentials on a budget: what to buy first",
    description: "নতুন বাবুর জন্য কম, মাঝারি আর স্বস্তির বাজেটে কোন জিনিস আগে কিনবেন আর কোনটা পরে কিনলেও চলবে, তার সহজ পরিকল্পনা।",
    enDescription: "A simple plan for what to buy first for a newborn on a small, medium or comfortable budget, and what can wait.",
    published: "2026-12-20",
    categories: ["baby-clothing", "feeding-nursing", "nursery-bedding", "skincare-bath", "health-safety"],
    links: [
      { href: "/age/0-6-months/", bn: "০–৬ মাসের জন্য কেনাকাটা", en: "Shop for 0–6 months" },
      { href: "/guide/newborn-checklist/", bn: "নবজাতকের তালিকা গাইড", en: "Newborn checklist guide" },
      { href: "/shop/", bn: "সব পণ্য দেখুন", en: "Browse all products" },
    ],
    sections: [
      {
        heading: "বাজেট ঠিক করার আগে",
        enHeading: "Before you set a budget",
        text: ["নবজাতকের খরচের বড় অংশ যায় পোশাক, ডায়াপার আর খাওয়ানোর জিনিসে। বাবু দ্রুত বড় হয় বলে একসাথে অনেক কিনলে অনেক জিনিস ব্যবহারই হয় না। নিচের তিনটি ধাপ শুধু পরিকল্পনার জন্য, প্রতিটি পণ্যের আসল দাম পণ্যের পেজেই দেখে নিন।"],
        en: ["Most newborn spending goes on clothes, diapers and feeding items. Babies grow fast, so buying a lot at once often means things never get used. The three tiers below are only a planning guide; check each product page for its actual price."],
      },
      {
        heading: "কম বাজেট: শুধু দরকারিটা",
        enHeading: "Small budget: only the essentials",
        text: ["প্রথম কয়েক সপ্তাহের জন্য এই জিনিসগুলো থাকলেই চলে। উপহারে পাওয়া জিনিসের তালিকা আগে মিলিয়ে নিন, যাতে একই জিনিস দুবার না কেনা হয়।"],
        en: ["These items are enough for the first few weeks. Check what gifts you have already received first, so you do not buy the same thing twice."],
        items: ["সুতি জামা ও রম্পার কয়েকটি", "ডায়াপার ও নরম রুমাল", "হালকা কাঁথা ও মশারি", "গোসলের গামলা ও নরম তোয়ালে"],
        enItems: ["A few cotton tops and rompers", "Diapers and soft cloths", "A light wrap and a mosquito net", "A bath tub and a soft towel"],
      },
      {
        heading: "মাঝারি বাজেট: আরাম বাড়ান",
        enHeading: "Medium budget: add comfort",
        text: ["দরকারি জিনিসের পর বাবা-মায়ের কাজ সহজ করে এমন জিনিস কিনুন। যেমন ফিডিং বোতল ও ব্রাশ (প্রয়োজন হলে), বাবুর বিছানা বা ম্যাট, আর নখ কাটার সেট।"],
        en: ["After the essentials, buy things that make parents' work easier, such as feeding bottles and a brush if you need them, a baby bed or mat, and a nail care set."],
      },
      {
        heading: "স্বস্তির বাজেট: পরে কিনলেও চলবে",
        enHeading: "Comfortable budget: things that can wait",
        text: ["খেলনা, বাড়তি পোশাক আর সাজের জিনিস বাবু একটু বড় হলে কিনলেই ভালো। তখন বুঝবেন কোনটা সত্যিই কাজে লাগছে। ১,৫০০ টাকা বা তার বেশি অর্ডারে ডেলিভারি ফ্রি, তাই দরকারি জিনিস একসাথে অর্ডার করলে ডেলিভারি খরচ বাঁচে।"],
        en: ["Toys, extra clothes and decorative items are better bought when your baby is a little older, once you know what you really use. Delivery is free on orders of ৳1,500 or more, so ordering essentials together saves the delivery charge."],
      },
      {
        heading: "সাধারণ প্রশ্ন",
        enHeading: "Common questions",
        text: ["ডেলিভারি চার্জ ঢাকার ভেতরে ৮০ টাকা, ঢাকার বাইরে ১২০ টাকা, আর ১,৫০০ টাকা বা তার বেশি অর্ডারে ফ্রি। সারা দেশে ক্যাশ অন ডেলিভারি আছে। ভুল বা ভাঙা পণ্য পেলে ডেলিভারির ৩ দিনের মধ্যে জানান।"],
        en: ["Delivery is ৳80 inside Dhaka, ৳120 outside Dhaka, and free on orders of ৳1,500 or more. Cash on delivery is available nationwide. Report wrong or broken items within 3 days of delivery."],
      },
    ],
  },
  {
    slug: "educational-toys-by-age",
    title: "শিক্ষামূলক খেলনা কেনার গাইড: ১ থেকে ৬ বছর বয়স অনুযায়ী",
    enTitle: "Educational toys by age: a buying guide for ages 1 to 6",
    description: "১ থেকে ৬ বছরের বাচ্চার জন্য কোন শিক্ষামূলক খেলনা কোন দক্ষতা বাড়ায়, আর কেনার আগে কী দেখবেন, সহজভাবে জানুন।",
    enDescription: "Which educational toys build which skills for children aged 1 to 6, and what to check before you buy.",
    published: "2026-12-20",
    categories: ["education", "toys"],
    links: [
      { href: "/age/1-3-years/", bn: "১–৩ বছরের জন্য", en: "Shop for 1–3 years" },
      { href: "/age/3-6-years/", bn: "৩–৬ বছরের জন্য", en: "Shop for 3–6 years" },
      { href: "/guide/toys-by-age/", bn: "বয়স অনুযায়ী খেলনা গাইড", en: "Toys by age guide" },
    ],
    sections: [
      {
        heading: "শিক্ষামূলক খেলনা মানে কী",
        enHeading: "What makes a toy educational",
        text: ["ভালো শিক্ষামূলক খেলনা বাচ্চাকে নিজে চেষ্টা করতে দেয়: মেলানো, সাজানো, গোনা, আঁকা বা গল্প বানানো। শুধু বোতাম টিপলে শব্দ হয় এমন খেলনায় বাচ্চা তাড়াতাড়ি আগ্রহ হারায়।"],
        en: ["A good educational toy lets a child try things themselves: matching, sorting, counting, drawing or making up stories. Toys that only make a sound when a button is pressed lose a child's interest quickly."],
      },
      {
        heading: "১ থেকে ২ বছর",
        enHeading: "1 to 2 years",
        text: ["এই বয়সে হাতের দক্ষতা আর কারণ-ফল বোঝা শুরু হয়। বড় ব্লক, স্ট্যাকিং কাপ, আকার মেলানোর খেলনা আর মোটা পাতার ছবির বই ভালো। ছোট টুকরো আছে এমন খেলনা এই বয়সে দেবেন না।"],
        en: ["Hand skills and cause-and-effect learning begin at this age. Big blocks, stacking cups, shape sorters and sturdy picture books are good. Do not give toys with small parts at this age."],
      },
      {
        heading: "২ থেকে ৪ বছর",
        enHeading: "2 to 4 years",
        text: ["রং, আকার আর সহজ শব্দ শেখার সময় এটি। সহজ পাজল, রং মেলানোর খেলনা, আঁকার সেট আর অক্ষরের ব্লক কাজে দেয়। বাচ্চার সাথে বসে খেললে শেখাটা আরও ভালো হয়।"],
        en: ["This is the time for colours, shapes and simple words. Easy puzzles, colour-matching toys, drawing sets and letter blocks all help. Sitting and playing together makes the learning stronger."],
      },
      {
        heading: "৪ থেকে ৬ বছর",
        enHeading: "4 to 6 years",
        text: ["স্কুলের প্রস্তুতির এই বয়সে গোনা, লেখা আর সমস্যা সমাধানের খেলনা ভালো: ম্যাগনেটিক ব্লক, বড় পাজল, সংখ্যা ও অক্ষরের সেট। ম্যাগনেটের খেলনায় চুম্বক ভেতরে শক্ত করে আটকানো কি না দেখে নিন।"],
        en: ["In these school-preparation years, counting, writing and problem-solving toys work well: magnetic blocks, bigger puzzles, and number and letter sets. With magnetic toys, check the magnets are firmly sealed inside."],
      },
      {
        heading: "কেনার আগে যা দেখবেন",
        enHeading: "What to check before you buy",
        text: ["পণ্যের বিবরণে লেখা বয়স, টুকরোর আকার আর ব্যাটারির ঢাকনা দেখে নিন। দাম পণ্যের পেজেই দেওয়া থাকে, আর ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে দাম দিতে পারবেন। ভুল বা ভাঙা পণ্য পেলে ৩ দিনের মধ্যে জানান।"],
        en: ["Check the stated age, the size of the pieces and the battery cover in the product description. Prices are shown on each product page, and with cash on delivery you pay when the parcel arrives. Report wrong or broken items within 3 days."],
      },
    ],
  },
  {
    slug: "birthday-gift-budget",
    title: "জন্মদিনের গিফট বাজেট অনুযায়ী: কম টাকায় ভালো উপহার",
    enTitle: "Birthday gifts by budget: good gifts for less",
    description: "কম, মাঝারি আর বড় বাজেটে বাচ্চার জন্মদিনের উপহার কীভাবে বাছবেন, আর সময়মতো পেতে কখন অর্ডার করবেন।",
    enDescription: "How to choose a child's birthday gift on a small, medium or bigger budget, and when to order so it arrives on time.",
    published: "2026-12-20",
    categories: ["gift-box", "combo-offers", "toys", "party"],
    links: [
      { href: "/guide/birthday-gift-ideas/", bn: "বয়স অনুযায়ী গিফট আইডিয়া", en: "Gift ideas by age" },
      { href: "/combos/", bn: "কম্বো অফার দেখুন", en: "See combo offers" },
      { href: "/shop/", bn: "সব পণ্য দেখুন", en: "Browse all products" },
    ],
    sections: [
      {
        heading: "বাজেট আগে, উপহার পরে",
        enHeading: "Budget first, gift second",
        text: ["আগে ঠিক করুন কত টাকার মধ্যে উপহার দেবেন, তারপর সেই বাজেটে বাচ্চার বয়স অনুযায়ী খুঁজুন। প্রতিটি পণ্যের দাম পণ্যের পেজে দেওয়া থাকে, তাই বাজেট মেলানো সহজ।"],
        en: ["Decide your budget first, then search within it for the child's age. Every product page shows its price, so matching a budget is easy."],
      },
      {
        heading: "কম বাজেট",
        enHeading: "Small budget",
        text: ["একটি ছোট কিন্তু কাজের জিনিসই যথেষ্ট: রং করার সেট, ছোট পাজল, স্টেশনারি বা একটি পছন্দের খেলনা। সাথে হাতে লেখা শুভেচ্ছা কার্ড দিলে উপহারটি আরও যত্নের মনে হয়।"],
        en: ["One small but useful item is enough: a colouring set, a small puzzle, stationery or a favourite toy. A handwritten card makes the gift feel more thoughtful."],
      },
      {
        heading: "মাঝারি বাজেট",
        enHeading: "Medium budget",
        text: ["কয়েকটি ছোট জিনিসের গিফট বক্স বা কম্বো নিলে উপহার বড় দেখায় আর আলাদা করে সাজাতে হয় না। ১,৫০০ টাকা বা তার বেশি অর্ডারে ডেলিভারি ফ্রি, সেটাও হিসাবে রাখুন।"],
        en: ["A gift box or combo of several small items looks bigger and needs no wrapping. Remember delivery is free on orders of ৳1,500 or more."],
      },
      {
        heading: "বড় বাজেট",
        enHeading: "Bigger budget",
        text: ["বড় উপহারের ক্ষেত্রে বাচ্চার বাবা-মায়ের কাছে জেনে নিন তার কী দরকার, যাতে একই জিনিস দুবার না হয়। বড় বিল্ডিং সেট, স্কুল ব্যাগ বা খেলাধুলার জিনিস অনেক দিন কাজে লাগে।"],
        en: ["For a bigger gift, ask the parents what the child needs so you do not duplicate something. A large building set, a school bag or sports gear gets used for a long time."],
      },
      {
        heading: "কখন অর্ডার করবেন",
        enHeading: "When to order",
        text: ["ঢাকার ভেতরে সাধারণত ১–২ কর্মদিবস আর ঢাকার বাইরে ৩–৫ কর্মদিবস লাগতে পারে, তাই অনুষ্ঠানের কয়েক দিন আগে অর্ডার করুন। ডেলিভারি চার্জ ঢাকায় ৮০ টাকা, বাইরে ১২০ টাকা, ১,৫০০ টাকার বেশি অর্ডারে ফ্রি। ক্যাশ অন ডেলিভারি আছে।"],
        en: ["Delivery usually takes 1–2 working days inside Dhaka and 3–5 outside, so order a few days before the event. Delivery is ৳80 in Dhaka, ৳120 outside, and free over ৳1,500. Cash on delivery is available."],
      },
    ],
  },
  {
    slug: "baby-dress-by-season",
    title: "ঋতু অনুযায়ী বেবি ড্রেস: গরম, বর্ষা আর শীতে কী পরাবেন",
    enTitle: "Baby dresses by season: hot, rainy and winter weather",
    description: "বাংলাদেশের গরম, বর্ষা আর শীতের আবহাওয়ায় বাবুর জন্য কোন কাপড় আর কোন ধরনের পোশাক আরামদায়ক, তার সহজ গাইড।",
    enDescription: "Which fabrics and clothing styles keep babies comfortable in Bangladesh's hot, rainy and winter weather.",
    published: "2026-12-20",
    categories: ["baby-clothing", "clothings"],
    links: [
      { href: "/age/0-6-months/", bn: "০–৬ মাসের পোশাক", en: "Clothes for 0–6 months" },
      { href: "/age/6-12-months/", bn: "৬–১২ মাসের পোশাক", en: "Clothes for 6–12 months" },
      { href: "/guide/choosing-baby-clothes/", bn: "বাচ্চার পোশাক কেনার নিয়ম", en: "How to choose baby clothes" },
    ],
    sections: [
      {
        heading: "গরমের দিনে",
        enHeading: "In hot weather",
        text: ["হালকা সুতি কাপড়ের ঢিলেঢালা জামা বাবুর জন্য সবচেয়ে আরামের। ঘামে ভিজে গেলে জামা বদলে দিন, আর গলায় বা বগলে র‍্যাশ হচ্ছে কি না খেয়াল রাখুন।"],
        en: ["Loose clothes in light cotton are most comfortable for babies. Change clothes that get damp with sweat, and watch for rashes around the neck and armpits."],
      },
      {
        heading: "বর্ষায়",
        enHeading: "In the rainy season",
        text: ["বর্ষায় কাপড় শুকাতে সময় লাগে, তাই বাড়তি কয়েকটি জামা হাতে রাখুন। দ্রুত শুকায় এমন হালকা কাপড় বেছে নিন, আর ভেজা জামা বাবুকে পরিয়ে রাখবেন না।"],
        en: ["Clothes take longer to dry in the rainy season, so keep a few extra sets ready. Choose light fabrics that dry quickly, and do not leave your baby in damp clothes."],
      },
      {
        heading: "শীতে",
        enHeading: "In winter",
        text: ["একটি ভারী জামার চেয়ে কয়েক স্তরের হালকা জামা ভালো, কারণ গরম লাগলে এক স্তর খুলে দেওয়া যায়। টুপি আর মোজা বাবুকে গরম রাখে। ঘুমের সময় ভারী কাঁথা মুখের ওপর যেন না আসে সেদিকে খেয়াল রাখুন।"],
        en: ["Several light layers are better than one heavy outfit, because you can remove a layer if your baby gets warm. A hat and socks help keep babies warm. At sleep time, make sure heavy blankets cannot cover the face."],
      },
      {
        heading: "মাপ আর কাপড় দেখে কিনুন",
        enHeading: "Check size and fabric",
        text: ["শুধু বয়স না দেখে বাবুর উচ্চতা-ওজন মিলিয়ে মাপ বাছুন, আর ভেতরের সেলাই নরম কি না দেখুন। নতুন জামা পরানোর আগে একবার ধুয়ে নিন। ভুল বা ভাঙা পণ্য পেলে ডেলিভারির ৩ দিনের মধ্যে জানান, আর ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে দাম দিন।"],
        en: ["Choose size by height and weight, not age alone, and check that inside seams are soft. Wash new clothes once before use. Report wrong or broken items within 3 days of delivery, and pay on delivery when the parcel arrives."],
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
