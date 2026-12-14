"use client";

import { useActionState } from "react";
import { addCardAction } from "../../actions";

const FIELDS = [
  { name: "front", label: "Front" },
  { name: "back", label: "Back" },
] as const;

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction.bind(null, deckId), {
    front: "",
    back: "",
  });

  return (
    <form action={formAction} className="flex flex-col gap-3">
      {FIELDS.map(({ name, label }) => {
        const error = state.errors?.[name];
        return (
          <div key={name} className="flex flex-col gap-1">
            <label htmlFor={name} className="font-medium">
              {label}
            </label>
            <input
              id={name}
              name={name}
              defaultValue={state[name]}
              aria-describedby={error ? `${name}-error` : undefined}
              className="rounded border border-gray-400 px-3 py-2"
            />
            {error && (
              <p id={`${name}-error`} role="alert" className="text-red-700">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50"
      >
        Add card
      </button>
    </form>
  );
}
