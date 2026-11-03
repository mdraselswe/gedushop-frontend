import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import BedtimeGame from "@/components/play/BedtimeGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "ঘুমের সময় — বাবুর ঘুমপাড়ানি গান ও তারা",
  description: "রাতের আকাশে চাপ দিয়ে তারা জ্বালান, আর নরম ঘুমপাড়ানি সুর চালান। গান ১০ মিনিট পর নিজেই থেমে যায়।",
  alternates: alternatesFor("/play/bedtime/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Bedtime">ঘুমের সময়</T>} hint={<T en="Light stars in the sky and play a soft lullaby.">আকাশে তারা জ্বালাও, আর নরম গান শোনো।</T>}>
      <BedtimeGame />
    </GamePage>
  );
}
