import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import NumberGame from "@/components/play/NumberGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চাদের সংখ্যা শেখা ১ থেকে ২০ — Learn Numbers 1 to 20",
  description: "ছবি গুনে আর শুনে বাংলা ও ইংরেজিতে ১ থেকে ২০ পর্যন্ত সংখ্যা শিখুন। Count from 1 to 20 in Bangla and English, free on GeduShop.",
  alternates: alternatesFor("/play/numbers/"),
};

export default function Page() {
  return (
    <GamePage
      title={<T en="Numbers">সংখ্যা শিখি</T>}
      hint={<T en="Tap a number, listen, and count the pictures together.">যেকোনো সংখ্যায় চাপ দিন, শুনুন, আর ছবিগুলো একসাথে গুনুন।</T>}
    >
      <NumberGame />
    </GamePage>
  );
}
