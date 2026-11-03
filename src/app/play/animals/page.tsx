import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import AnimalsGame from "@/components/play/AnimalsGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "কে ডাকে? — বাচ্চাদের প্রাণীর ডাক শেখার খেলা",
  description: "গরু, বিড়াল, হাঁস, বাঘ কে কীভাবে ডাকে? প্রাণীতে চাপ দিলে গেদু ডেকে শোনাবে। বাংলা ও ইংরেজিতে ফ্রি খেলা।",
  alternates: alternatesFor("/play/animals/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Animal sounds">কে ডাকে?</T>} hint={<T en="Tap an animal and Gedu makes its sound.">প্রাণীতে চাপ দাও, গেদু ওর মতো ডাকবে।</T>}>
      <AnimalsGame />
    </GamePage>
  );
}
