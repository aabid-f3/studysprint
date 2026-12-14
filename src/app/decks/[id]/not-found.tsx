import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">Deck not found</h1>
      <Link href="/" className="underline">
        Back to all decks
      </Link>
    </main>
  );
}
