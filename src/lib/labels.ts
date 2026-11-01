"use client";

import { useLang } from "./i18n";

// Bangla for text that arrives as data rather than sitting in a component: option
// lists, order statuses, and messages made in the cart code or sent by the shop.
// English is the key because that is the form the data has; anything not listed
// (a new message from WordPress, say) shows as it came.
const BN: Record<string, string> = {
  Relevance: "সবচেয়ে মানানসই",
  Popular: "জনপ্রিয়",
  Newest: "নতুন আগে",
  "Price: Low to High": "দাম: কম থেকে বেশি",
  "Price: High to Low": "দাম: বেশি থেকে কম",
  "Top Rated": "রেটিং বেশি",
  "Customer rating": "ক্রেতাদের রেটিং",
  "Biggest Discount": "ছাড় বেশি",
  "Biggest Saving": "সাশ্রয় বেশি",
  "Biggest saving": "সাশ্রয় বেশি",
  "Highest saving %": "সাশ্রয়ের হার বেশি",
  "Name: A–Z": "নাম: A–Z",
  "Under ৳200": "৳২০০-এর নিচে",
  "Under ৳500": "৳৫০০-এর নিচে",
  "৳200 – ৳500": "৳২০০ – ৳৫০০",
  "৳500 – ৳1000": "৳৫০০ – ৳১,০০০",
  "৳1000 – ৳2000": "৳১,০০০ – ৳২,০০০",
  "Over ৳1000": "৳১,০০০-এর বেশি",
  "Over ৳2000": "৳২,০০০-এর বেশি",

  "Order placed": "অর্ডার হয়েছে",
  "Confirmed & preparing": "কনফার্ম, প্যাকিং চলছে",
  "Order received": "অর্ডার পেয়েছি",
  "On hold": "অপেক্ষায় আছে",
  "Confirmed — preparing your order": "কনফার্ম হয়েছে, আপনার অর্ডার প্যাক হচ্ছে",
  Received: "পেয়েছি",
  Preparing: "প্যাকিং চলছে",
  Delivered: "পৌঁছে গেছে",
  Cancelled: "বাতিল",
  Refunded: "টাকা ফেরত দেওয়া হয়েছে",
  Failed: "হয়নি",

  "Added to cart": "কার্টে রাখা হয়েছে",
  "Sorry, not enough stock available": "দুঃখিত, এতগুলো স্টকে নেই",
  "Couldn't update cart — please try again": "কার্ট আপডেট হয়নি, আবার চেষ্টা করুন",
  "This coupon code is not valid.": "এই কুপন কোডটি সঠিক নয়।",
  "This coupon has expired.": "এই কুপনের মেয়াদ শেষ।",
  "This coupon has reached its usage limit.": "এই কুপনটি আর ব্যবহার করা যাবে না।",
  "Your cart total is too high for this coupon.": "কার্টের মোট দাম এই কুপনের সীমার চেয়ে বেশি।",
  "This coupon is already applied.": "এই কুপনটি আগেই যোগ করা হয়েছে।",
  "This coupon can’t be applied.": "এই কুপনটি এই অর্ডারে চলবে না।",
};

/** `label("Popular")` gives the viewer's language; `Only 3 left` keeps its number. */
export function useLabel() {
  const lang = useLang();
  return (text: string) => {
    if (lang === "en") return text;
    const left = text.match(/^Only (\d+) left in stock$/);
    if (left) return `স্টকে আছে মাত্র ${left[1]}টি`;
    return BN[text] ?? text;
  };
}
