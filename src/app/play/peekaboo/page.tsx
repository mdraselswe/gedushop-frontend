import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import PeekabooGame from "@/components/play/PeekabooGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "লুকোচুরি — ছোট্ট বাবুদের টুকি খেলা",
  description: "গেদু গাছ, ঝুড়ি আর সোফার পেছনে লুকিয়েছে। চাপ দিয়ে খুঁজে বের করুন। ১ থেকে ৩ বছরের বাবুদের জন্য সহজ ফ্রি খেলা।",
  alternates: alternatesFor("/play/peekaboo/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Peekaboo">লুকোচুরি</T>} hint={<T en="Where is Gedu? Tap to find out.">গেদু কোথায় লুকাল? চাপ দিয়ে খুঁজে দেখো।</T>}>
      <PeekabooGame />
    </GamePage>
  );
}
