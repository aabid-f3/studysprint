import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/lib/cards";
import { AddCardForm } from "./add-card-form";

export default async function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-4">
      <Link href="/" className="underline">
        Back to all decks
      </Link>
      <h1 className="break-words text-2xl font-bold">{deck.name}</h1>
      {deck.cards.length === 0 ? (
        <div className="flex items-center gap-3">
          <button disabled className="rounded bg-blue-700 px-4 py-2 text-white opacity-50">
            Study
          </button>
          <p>Add a card first</p>
        </div>
      ) : (
        <Link
          href={`/decks/${deck.id}/study`}
          className="self-start rounded bg-blue-700 px-4 py-2 text-white"
        >
          Study
        </Link>
      )}
      <AddCardForm deckId={deck.id} />
      {deck.cards.length === 0 ? (
        <p>No cards yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {deck.cards.map((card) => (
            <li key={card.id} className="break-words rounded border border-gray-400 p-3">
              <p>Front: {card.front}</p>
              <p>Back: {card.back}</p>
              <p>Box {card.box}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
