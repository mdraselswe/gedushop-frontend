import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import FunnyFaceGame from "@/components/play/FunnyFaceGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "মজার মুখ বানাও — বাচ্চাদের হাসির খেলা",
  description: "চোখ, নাক, কান আর মুখ বদলে মজার মুখ বানান: হাতির শুঁড়, খরগোশের কান, এক চোখ। ছবি রেখে দিন বা শেয়ার করুন।",
  alternates: alternatesFor("/play/funny-face/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Funny faces">মজার মুখ বানাই</T>} hint={<T en="Swap the eyes, nose, ears and mouth to make a silly face.">চোখ, নাক, কান আর মুখ বদলে হাসির মুখ বানাও।</T>}>
      <FunnyFaceGame />
    </GamePage>
  );
}
