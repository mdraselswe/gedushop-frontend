import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import MatchGame from "@/components/play/MatchGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চাদের ছবি ও শব্দ মেলানোর গেম",
  description: "বাংলা শব্দের সাথে ছবি মেলানোর মজার মেমোরি গেম। ফোন বা কম্পিউটারে ফ্রি খেলুন।",
  alternates: alternatesFor("/play/match/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Match pictures">ছবি মেলাই</T>} hint={<T en="Flip the cards and find each word with its picture.">কার্ড উল্টে একই জিনিসের শব্দ আর ছবি খুঁজে বের করুন।</T>}>
      <MatchGame />
    </GamePage>
  );
}
