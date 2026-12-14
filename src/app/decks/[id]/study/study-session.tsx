"use client";

import { useState, useTransition } from "react";
import type { Card } from "@/lib/cards";
import { summarize } from "@/lib/domain";
import { recordAnswerAction } from "../../../actions";

const BUTTON = "rounded px-4 py-2 text-white disabled:opacity-50";

export function StudySession({ cards }: { cards: Card[] }) {
  // Fixed at the start: saving a box re-renders the page, which would reorder the cards.
  const [sessionCards] = useState(cards);
  const [results, setResults] = useState<boolean[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [saving, startSaving] = useTransition();
  const card = sessionCards[results.length];

  function answer(correct: boolean) {
    setFailed(false);
    startSaving(async () => {
      try {
        await recordAnswerAction(card.id, correct);
        setResults((previous) => [...previous, correct]);
        setRevealed(false);
      } catch {
        setFailed(true);
      }
    });
  }

  if (!card) {
    const { correct, total } = summarize(results);
    return (
      <p className="text-xl font-medium">
        Done — {correct} of {total} correct
      </p>
    );
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="w-full break-words rounded border border-gray-400 p-4">
        <p>{card.front}</p>
        {revealed && <p className="mt-4 border-t border-gray-400 pt-4">{card.back}</p>}
      </div>
      {revealed ? (
        <div className="flex gap-2">
          <button onClick={() => answer(true)} disabled={saving} className={`${BUTTON} bg-green-700`}>
            Correct
          </button>
          <button onClick={() => answer(false)} disabled={saving} className={`${BUTTON} bg-red-700`}>
            Wrong
          </button>
        </div>
      ) : (
        <button onClick={() => setRevealed(true)} className={`${BUTTON} bg-blue-700`}>
          Show answer
        </button>
      )}
      {failed && (
        <p role="alert" className="text-red-700">
          Could not save your answer. Try again.
        </p>
      )}
    </div>
  );
}
