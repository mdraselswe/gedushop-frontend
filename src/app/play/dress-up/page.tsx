import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import DressUpGame from "@/components/play/DressUpGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "গেদুকে সাজাও — বাচ্চাদের মজার সাজানোর গেম",
  description: "গেদুকে টুপি, চশমা, গোঁফ আর বো টাই পরিয়ে সাজান, তারপর ছবিটা রেখে দিন বা শেয়ার করুন। ফোন বা কম্পিউটারে ফ্রি খেলুন।",
  alternates: alternatesFor("/play/dress-up/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Dress up Gedu">গেদুকে সাজাই</T>} hint={<T en="Pick a hat, glasses and more. Tap again to take it off.">টুপি, চশমা আর আরও কিছু বেছে নিন। আবার চাপ দিলে খুলে যাবে।</T>}>
      <DressUpGame />
    </GamePage>
  );
}
