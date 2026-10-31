import type { Metadata } from "next";
import BalloonGame from "@/components/play/BalloonGame";
import GamePage from "@/components/play/GamePage";

export const metadata: Metadata = {
  title: "বেলুন ফোটানোর বাংলা বর্ণ গেম",
  description: "ঠিক বর্ণের বেলুন ফুটিয়ে খেলতে খেলতে বাংলা বর্ণ চিনুন। বাচ্চাদের জন্য ফ্রি গেম।",
  alternates: { canonical: "/play/balloons/" },
};

export default function Page() {
  return (
    <GamePage title="বেলুন ফোটাই" hint="উপরে যে বর্ণটি দেখছেন, সেই বর্ণের বেলুনে চাপ দিন।">
      <BalloonGame />
    </GamePage>
  );
}
