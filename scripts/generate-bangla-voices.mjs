// Records the Bangla voice clips with Gemini TTS. Run once; the site then serves plain
// mp3 files and calls no voice service. The free tier allows about 10 requests a day, so
// each request records a list of lines, cut apart at the pauses. Stops cleanly at a daily
// limit: run it again and it carries on from where it stopped.
//
//   $env:GEMINI_API_KEY = "..."    (from https://aistudio.google.com/apikey)
//   node scripts/generate-bangla-voices.mjs            all clips still missing
//   node scripts/generate-bangla-voices.mjs sample     a few clips (2 requests), to judge first
//   node scripts/generate-bangla-voices.mjs --voice Kore --model gemini-3.8-flash-lite-tts
//
// Needs ffmpeg on PATH, or its path in $env:FFMPEG.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) throw new Error("Set GEMINI_API_KEY first.");
const FFMPEG = process.env.FFMPEG ?? "ffmpeg";
const arg = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at > 0 ? process.argv[at + 1] : fallback;
};
const MODEL = arg("model", "gemini-3.8-flash-tts");
const VOICE = arg("voice", "Leda");
const SAMPLE = process.argv.includes("sample");
const OUT = SAMPLE ? "voice-sample" : "public/audio/bn";
const DONE = join(tmpdir(), "gedu-bangla-voices-done.json");
const LINES_PER_REQUEST = 12;

const TEACHER = "A warm, natural Bangladeshi woman teaching a small child in clear standard Bangla. Speak slowly and pronounce every sound exactly.";
const GEDU = "A cheerful, cute little Bangladeshi child speaking natural Bangla with a smile.";
const LIST = "This is a list of separate recordings. Read every line exactly as written and in order, with a silent pause of two full seconds after each line. Say nothing else.";

const LETTERS = [
  ["অ", "অজগর"], ["আ", "আম"], ["ই", "ইলিশ"], ["ঈ", "ঈগল"], ["উ", "উট"], ["ঊ", "ঊষা"], ["এ", "একতারা"], ["ও", "ওল"],
  ["ক", "কলা"], ["খ", "খরগোশ"], ["গ", "গরু"], ["ঘ", "ঘড়ি"], ["চ", "চশমা"], ["ছ", "ছাতা"], ["জ", "জবা"], ["ড", "ডিম"],
  ["ত", "তারা"], ["দ", "দই"], ["ন", "নৌকা"], ["প", "পাখি"], ["ফ", "ফুল"], ["ব", "বই"], ["ভ", "ভালুক"], ["ম", "মাছ"],
  ["র", "রংধনু"], ["ল", "লেবু"], ["শ", "শিশু"], ["স", "সূর্য"], ["হ", "হাতি"],
];
const NUMBERS = ["এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়", "দশ", "এগারো", "বারো", "তেরো", "চৌদ্দ", "পনেরো", "ষোলো", "সতেরো", "আঠারো", "উনিশ", "বিশ"];

const clips = [];
const add = (name, text, style) => clips.push({ name, text, style });
LETTERS.forEach(([letter, word], i) => {
  add(`letter-${i}`, `${letter}, ${letter}-তে ${word}।`, TEACHER);
  add(`name-${i}`, `${letter}।`, TEACHER);
});
["আম", "হাঁস", "বল", "মাছ", "ফুল", "গাড়ি"].forEach((word, i) => add(`word-${i}`, `${word}।`, TEACHER));
NUMBERS.forEach((word, i) => add(`num-${i + 1}`, `${word}।`, TEACHER));
add("win", "বাহ, দারুণ হয়েছে!", GEDU);
["হ্যালো! আমি গেদু।", "আমার সাথে খেলবে?", "হি হি, কাতুকুতু লাগে!", "চলো, খেলনা দেখি!"].forEach((line, i) => add(`gedu-${i}`, line, GEDU));

async function record(lines, style) {
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: { "x-goog-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      input: [{ type: "user_input", content: [{ type: "text", text: lines.join("\n\n"), annotations: [{ type: "speech_metadata", style: lines.length > 1 ? `${style} ${LIST}` : style }] }] }],
      response_format: { type: "audio" },
      generation_config: { speech_config: [{ voice: VOICE }] },
    }),
  });
  if (!response.ok) return { status: response.status, detail: (await response.text()).slice(0, 300) };
  const body = await response.json();
  const audio = body.steps?.filter((s) => s.type === "model_output").flatMap((s) => s.content ?? []).filter((c) => c.type === "audio").at(-1);
  if (!audio?.data) return { status: 0, detail: "No audio in the response." };
  return { status: 200, wav: Buffer.from(audio.data, "base64") };
}

/** Where to cut a recording of `count` lines: the middles of its longest pauses, or null if it has too few. */
function cuts(wav, count) {
  const log = spawnSync(FFMPEG, ["-hide_banner", "-i", wav, "-af", "silencedetect=noise=-45dB:d=0.3", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const [, h, m, s] = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const length = +h * 3600 + +m * 60 + +s;
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((match) => +match[1]);
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((match) => +match[1]);
  const pauses = starts
    .map((start, i) => ({ start, end: ends[i] ?? length }))
    .filter(({ start, end }) => start > 0.05 && end < length - 0.05);
  if (pauses.length < count - 1) return null;
  const longest = [...pauses].sort((a, b) => b.end - b.start - (a.end - a.start)).slice(0, count - 1);
  return longest.map(({ start, end }) => (start + end) / 2).sort((a, b) => a - b);
}

// Trims the silence at both ends, so a tap answers straight away.
const TRIM = "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse";

mkdirSync(OUT, { recursive: true });
const done = new Set(!SAMPLE && existsSync(DONE) ? JSON.parse(readFileSync(DONE, "utf8")) : []);
const todo = (SAMPLE ? ["letter-8", "name-8", "letter-27", "num-5", "num-14", "gedu-2", "win"].map((n) => clips.find((c) => c.name === n)) : clips).filter((c) => !done.has(c.name));
const batches = [];
for (const style of [TEACHER, GEDU]) {
  const lines = todo.filter((c) => c.style === style);
  for (let i = 0; i < lines.length; i += LINES_PER_REQUEST) batches.push(lines.slice(i, i + LINES_PER_REQUEST));
}
const wav = join(tmpdir(), "gedu-voice.wav");
let recorded = 0;

for (const batch of batches) {
  let result;
  for (let attempt = 0; attempt < 4; attempt++) {
    result = await record(batch.map((c) => c.text), batch[0].style);
    if (result.status === 200 || (result.status !== 429 && result.status < 500)) break;
    if (/per day|PerDay/i.test(result.detail)) break;
    await new Promise((resolve) => setTimeout(resolve, 35000));
  }
  if (result.status !== 200) {
    console.log(`Stopped at ${batch[0].name} (${recorded}/${todo.length} recorded this run): ${result.status} ${result.detail}`);
    console.log("Run the script again later to continue.");
    process.exit(1);
  }
  writeFileSync(wav, result.wav);
  const points = cuts(wav, batch.length);
  if (!points) {
    // Nothing saved: a wrong cut would pair a letter with the wrong sound.
    console.log(`Stopped at ${batch[0].name}: the recording has too few pauses to cut into ${batch.length} clips. Nothing from this request was saved.`);
    process.exit(1);
  }
  batch.forEach((clip, i) => {
    const range = [...(i > 0 ? ["-ss", String(points[i - 1])] : []), ...(i < points.length ? ["-to", String(points[i])] : [])];
    execFileSync(FFMPEG, ["-y", "-loglevel", "error", ...range, "-i", wav, "-af", TRIM, "-ac", "1", "-b:a", "48k", join(OUT, `${clip.name}.mp3`)]);
    if (!SAMPLE) done.add(clip.name);
    recorded++;
    console.log(`${recorded}/${todo.length} ${clip.name}`);
  });
  if (!SAMPLE) writeFileSync(DONE, JSON.stringify([...done]));
}
console.log(SAMPLE ? `Samples are in ${OUT}. Listen before recording the rest.` : "All clips recorded.");
