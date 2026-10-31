import type { Metadata } from "next";
import LetterGame from "@/components/play/LetterGame";
import GamePage from "@/components/play/GamePage";

export const metadata: Metadata = {
  title: "বাংলা বর্ণমালা শেখা: বাচ্চাদের জন্য ছবিসহ অ আ ক খ",
  description: "ছবি আর সহজ শব্দ দিয়ে বাচ্চাকে বাংলা বর্ণ চেনান। ফ্রি, কোনো ডাউনলোড ছাড়াই।",
  alternates: { canonical: "/play/letters/" },
};

export default function Page() {
  return (
    <GamePage title="বর্ণ শিখি" hint="যেকোনো বর্ণে চাপ দিন, তার শব্দ আর ছবি দেখুন।">
      <LetterGame />
    </GamePage>
  );
}
