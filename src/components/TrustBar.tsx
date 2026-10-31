import { Banknote, RotateCcw, Truck } from "lucide-react";

const ITEMS = [
  { Icon: Banknote, title: "ক্যাশ অন ডেলিভারি", sub: "হাতে পেয়ে দাম দিন", tint: "bg-sun-100" },
  { Icon: Truck, title: "সারা দেশে ডেলিভারি", sub: "বাংলাদেশের সব জেলায়", tint: "bg-mint-100" },
  { Icon: RotateCcw, title: "সহজ রিটার্ন", sub: "কোনো ঝামেলা ছাড়াই", tint: "bg-bubble-100" },
];

export default function TrustBar() {
  return (
    <ul lang="bn" className="grid grid-cols-3 gap-2 sm:gap-3">
      {ITEMS.map(({ Icon, title, sub, tint }) => (
        <li key={title} className={`flex flex-col items-center gap-1.5 rounded-2xl p-2.5 text-center sm:flex-row sm:gap-3 sm:p-3 sm:text-left ${tint}`}>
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
