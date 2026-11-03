import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import StickerBook from "@/components/play/StickerBook";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চাদের sticker খাতা — খেলে sticker জেতো",
  description: "গেদুর খেলাঘরে প্রতিটা খেলা শেষ করলে একটা sticker পাওয়া যায়। কতগুলো জমল দেখুন, কোনো account লাগবে না।",
  alternates: alternatesFor("/play/stickers/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="My sticker book">আমার sticker খাতা</T>} hint={<T en="Finish any game to win a new sticker.">প্রতিটা খেলা শেষ করলে একটা নতুন sticker পাবে।</T>}>
      <StickerBook />
    </GamePage>
  );
}
