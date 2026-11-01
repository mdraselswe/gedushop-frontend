import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import LetterGame from "@/components/play/LetterGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাংলা বর্ণমালা শেখা: বাচ্চাদের জন্য ছবিসহ অ আ ক খ",
  description: "ছবি আর সহজ শব্দ দিয়ে বাচ্চাকে বাংলা বর্ণ চেনান। ফ্রি, কোনো ডাউনলোড ছাড়াই।",
  alternates: alternatesFor("/play/letters/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Bangla letters">বর্ণ শিখি</T>} hint={<T en="Tap a letter to hear its word and see the picture.">যেকোনো বর্ণে চাপ দিন, শব্দটি শুনুন আর ছবি দেখুন।</T>}>
      <LetterGame />
    </GamePage>
  );
}
