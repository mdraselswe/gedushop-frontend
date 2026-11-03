import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import BirthdayCard from "@/components/play/BirthdayCard";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চার নামে জন্মদিনের card বানান — ফ্রি",
  description: "বাবুর নাম আর বয়স দিন, গেদু সহ রঙিন জন্মদিনের card তৈরি হবে। ছবি রেখে দিন বা WhatsApp-এ পাঠান।",
  alternates: alternatesFor("/play/birthday-card/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Birthday card">জন্মদিনের card</T>} hint={<T en="Add a name and age, and the card is ready.">নাম আর বয়স দিন, card তৈরি।</T>}>
      <BirthdayCard />
    </GamePage>
  );
}
