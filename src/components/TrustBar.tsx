import { Banknote, RotateCcw, Truck } from "lucide-react";
import { T } from "@/lib/i18n";

const ITEMS = [
  { Icon: Banknote, title: <T en="Cash on delivery">ক্যাশ অন ডেলিভারি</T>, sub: <T en="Pay when it arrives">হাতে পেয়ে দাম দিন</T>, key: "cod", tint: "bg-sun-100" },
  { Icon: Truck, title: <T en="Nationwide delivery">সারা দেশে ডেলিভারি</T>, sub: <T en="Every district in Bangladesh">বাংলাদেশের সব জেলায়</T>, key: "delivery", tint: "bg-mint-100" },
  { Icon: RotateCcw, title: <T en="Easy returns">সহজ রিটার্ন</T>, sub: <T en="Wrong or damaged item">ভুল বা ভাঙা পণ্য এলে</T>, key: "returns", tint: "bg-bubble-100" },
];

export default function TrustBar() {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:gap-3">
      {ITEMS.map(({ Icon, title, sub, tint, key }) => (
        <li key={key} className={`flex flex-col items-center gap-1.5 rounded-2xl p-2.5 text-center sm:flex-row sm:gap-3 sm:p-3 sm:text-left ${tint}`}>
          <Icon className="size-6 shrink-0 text-plum-800" strokeWidth={2} />
          <span className="min-w-0">
            <span className="block text-xs font-bold leading-tight text-plum-900 sm:text-base">{title}</span>
            <span className="hidden text-sm text-plum-700 sm:block">{sub}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
