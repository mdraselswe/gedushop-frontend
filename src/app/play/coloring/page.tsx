import type { Metadata } from "next";
import ColoringGame from "@/components/play/ColoringGame";
import GamePage from "@/components/play/GamePage";

export const metadata: Metadata = {
  title: "বাচ্চাদের ছবি রং করার গেম ও প্রিন্টেবল কালারিং পেজ",
  description: "ফোনে ছবি রং করুন বা কালারিং পেজ প্রিন্ট করে নিন। বেলুন, মাছ, ফুল আর বাড়ির ছবি, একদম ফ্রি।",
  alternates: { canonical: "/play/coloring/" },
};

export default function Page() {
  return (
    <GamePage title="ছবি রং করি" hint="একটা রং বেছে নিন, তারপর ছবির যেকোনো অংশে চাপ দিন।">
      <ColoringGame />
    </GamePage>
  );
}
