import Link from "next/link";

// Placeholder until ticket 02 adds the deck page.
export default function DeckPage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-4 p-4">
      <p>The deck page is not built yet.</p>
      <Link href="/" className="underline">
        Back to all decks
      </Link>
    </main>
  );
}
