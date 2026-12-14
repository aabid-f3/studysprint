"use client";

import { useActionState } from "react";
import { createDeckAction } from "./actions";

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, { name: "" });

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name" className="font-medium">
        Deck name
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          defaultValue={state.name}
          aria-describedby={state.error ? "name-error" : undefined}
          className="min-w-0 flex-1 rounded border border-gray-400 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50"
        >
          Create deck
        </button>
      </div>
      {state.error && (
        <p id="name-error" role="alert" className="text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
