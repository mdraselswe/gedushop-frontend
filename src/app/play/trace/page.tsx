import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import TraceGame from "@/components/play/TraceGame";
import GamePage from "@/components/play/GamePage";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "আঙুল দিয়ে বর্ণ লেখা — অ আ ক খ ও A B C ট্রেসিং",
  description: "বড় ডট-করা বর্ণের ওপর আঙুল দিয়ে লিখে হাতেখড়ি। বাংলা ও ইংরেজি বর্ণ, সাথে প্রিন্ট করার মতো অনুশীলনের পাতা।",
  alternates: alternatesFor("/play/trace/"),
};

export default function Page() {
  return (
    <GamePage title={<T en="Trace letters">আঙুলে বর্ণ লিখি</T>} hint={<T en="Go over the dotted letter with your finger.">ডট-করা বর্ণের ওপর আঙুল দিয়ে লেখো।</T>}>
      <TraceGame />
    </GamePage>
  );
}
