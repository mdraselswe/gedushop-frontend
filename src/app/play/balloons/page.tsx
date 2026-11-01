import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import BalloonGame from "@/components/play/BalloonGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বেলুন ফোটানোর বাংলা বর্ণ গেম",
  description: "ঠিক বর্ণের বেলুন ফুটিয়ে খেলতে খেলতে বাংলা বর্ণ চিনুন। বাচ্চাদের জন্য ফ্রি গেম।",
  alternates: alternatesFor("/play/balloons/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Pop balloons">বেলুন ফোটাই</T>} hint={<T en="Tap the balloon showing the letter at the top.">উপরে যে বর্ণটি দেখছেন, সেই বর্ণের বেলুনে চাপ দিন।</T>}>
      <BalloonGame />
    </GamePage>
  );
}
