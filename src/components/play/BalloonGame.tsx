"use client";

import { useEffect, useRef, useState } from "react";
import PlayWin from "./PlayWin";

const LETTERS = ["অ", "আ", "ই", "ক", "খ", "গ", "ম", "ব"];
const COLORS = ["#e4574c", "#7cc4f5", "#ffd84d", "#6fcf8e", "#f7a1c4", "#9b7fd4"];
const GOAL = 5;
const MAX_IN_AIR = 6;

type Balloon = { id: number; letter: string; left: number; top: number; color: string; seconds: number };

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/** Pop the balloons carrying the named letter. With reduced motion they simply wait in place. */
export default function BalloonGame() {
  const [target, setTarget] = useState(LETTERS[0]);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [score, setScore] = useState(0);
  const nextId = useRef(0);
  const targetRef = useRef(target);

  useEffect(() => {
    targetRef.current = target;
  }, [target]);

  useEffect(() => {
    if (score >= GOAL) return;
    const spawn = () =>
      setBalloons((list) => {
        if (list.length >= MAX_IN_AIR) return list;
        const needsTarget = !list.some((b) => b.letter === targetRef.current);
        return [
          ...list,
          {
            id: nextId.current++,
            letter: needsTarget ? targetRef.current : pick(LETTERS),
            left: 4 + Math.random() * 74,
            top: 5 + Math.random() * 65,
            color: pick(COLORS),
            seconds: 6 + Math.random() * 3,
          },
        ];
      });
    const timer = setInterval(spawn, 800);
    return () => clearInterval(timer);
  }, [score]);

  const pop = (balloon: Balloon) => {
    if (balloon.letter !== target) return;
    setBalloons((list) => list.filter((b) => b.id !== balloon.id));
    setScore((s) => s + 1);
    setTarget(pick(LETTERS));
  };

  if (score >= GOAL) {
    return (
      <PlayWin
        message="দারুণ! সব বেলুন ফুটেছে!"
        onAgain={() => {
          setBalloons([]);
          setScore(0);
        }}
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-2 font-heading text-xl font-bold text-plum-900">
        <span>
          খুঁজে ফোটাও: <span data-target className="text-3xl text-coral-600">{target}</span>
        </span>
        <span aria-live="polite">{score} / {GOAL}</span>
      </div>
      <div data-balloon-sky className="relative h-[26rem] overflow-hidden rounded-3xl bg-sky-100">
        {balloons.map((b) => (
          <button
            key={b.id}
            data-balloon={b.letter}
            onClick={() => pop(b)}
            onAnimationEnd={() => setBalloons((list) => list.filter((x) => x.id !== b.id))}
            aria-label={`${b.letter} বেলুন`}
            className="balloon absolute flex h-20 w-16 items-center justify-center font-heading text-3xl font-bold text-plum-900"
            style={{ left: `${b.left}%`, "--balloon-top": `${b.top}%`, "--balloon-seconds": `${b.seconds}s`, backgroundColor: b.color } as React.CSSProperties}
          >
            {b.letter}
          </button>
        ))}
      </div>
    </div>
  );
}
