import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import AbcGame from "@/components/play/AbcGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "English Alphabet for Kids — ছবি ও উচ্চারণসহ A B C শেখা",
  description: "ছবি আর শব্দ শুনে বাচ্চাকে ইংরেজি বর্ণ চেনান। Learn A to Z with pictures and sound, free on GeduShop.",
  alternates: alternatesFor("/play/abc/"),
};

export default function Page() {
  return (
    <GamePage
      title={<T en="English letters">ইংরেজি বর্ণ শিখি</T>}
      hint={<T en="Tap a letter to hear its word and see the picture.">যেকোনো বর্ণে চাপ দিন, শব্দটি শুনুন আর ছবি দেখুন।</T>}
    >
      <AbcGame />
    </GamePage>
  );
}
