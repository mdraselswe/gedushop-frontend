import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import ColoringGame from "@/components/play/ColoringGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চাদের ছবি রং করার গেম ও প্রিন্টেবল কালারিং পেজ",
  description: "ফোনে ছবি রং করুন বা কালারিং পেজ প্রিন্ট করে নিন। বেলুন, মাছ, ফুল আর বাড়ির ছবি, একদম ফ্রি।",
  alternates: alternatesFor("/play/coloring/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Colouring">ছবি রং করি</T>} hint={<T en="Pick a colour, then tap any part of the picture.">একটা রং বেছে নিন, তারপর ছবির যেকোনো অংশে চাপ দিন।</T>}>
      <ColoringGame />
    </GamePage>
  );
}
