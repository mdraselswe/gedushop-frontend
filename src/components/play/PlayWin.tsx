import Link from "@/components/Link";
import GeduBaby from "@/components/GeduBaby";

/** End of a round: Gedu cheers, the game can restart, and the shop is one soft step away. */
export default function PlayWin({ message, onAgain }: { message: string; onAgain: () => void }) {
  return (
    <div role="status" className="pop-in flex flex-col items-center gap-2 rounded-blob bg-sun-100 p-6 text-center">
      <GeduBaby mood="wow" className="size-28" />
      <p className="font-heading text-2xl font-bold text-plum-900">{message}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button onClick={onAgain} className="toy-press rounded-full bg-coral-500 px-6 py-3 font-bold text-white hover:bg-coral-600">
          আবার খেলি
        </button>
        <Link href="/category/toys" className="toy-press rounded-full bg-white px-6 py-3 font-bold text-plum-800 [--lip:var(--color-sun-500)]">
          খেলনা দেখুন
        </Link>
      </div>
    </div>
  );
}
