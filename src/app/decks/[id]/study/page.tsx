import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/lib/cards";
import { orderForSession } from "@/lib/domain";
import { StudySession } from "./study-session";

export default async function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-4">
      <Link href={`/decks/${deck.id}`} className="underline">
        Back to deck
      </Link>
      <h1 className="break-words text-2xl font-bold">{deck.name}</h1>
      {deck.cards.length === 0 ? (
        <p>Add a card first</p>
      ) : (
        <StudySession cards={orderForSession(deck.cards)} />
      )}
    </main>
  );
}
