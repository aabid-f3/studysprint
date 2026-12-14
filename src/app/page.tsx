import Link from "next/link";
import { listDecks } from "@/lib/decks";
import { formatCardCount } from "@/lib/domain";
import { CreateDeckForm } from "./create-deck-form";

// Read the database on every request, not once at build time.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const decks = await listDecks();

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-4">
      <h1 className="text-2xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      {decks.length === 0 ? (
        <p>No decks yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link href={`/decks/${deck.id}`} className="break-words underline">
                {deck.name} · {formatCardCount(deck.cardCount)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
