import type { Metadata } from "next";
import MatchGame from "@/components/play/MatchGame";
import GamePage from "@/components/play/GamePage";

export const metadata: Metadata = {
  title: "বাচ্চাদের ছবি ও শব্দ মেলানোর গেম",
  description: "বাংলা শব্দের সাথে ছবি মেলানোর মজার মেমোরি গেম। ফোন বা কম্পিউটারে ফ্রি খেলুন।",
  alternates: { canonical: "/play/match/" },
};

export default function Page() {
  return (
    <GamePage title="ছবি মেলাই" hint="কার্ড উল্টে একই জিনিসের শব্দ আর ছবি খুঁজে বের করুন।">
      <MatchGame />
    </GamePage>
  );
}
