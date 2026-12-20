import Link from "next/link";

export default function HelpPage() {
  return (
    <main className="mx-auto min-h-[50vh] max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">Help &amp; support</h1>
      <p className="mx-auto mt-4 max-w-xl text-ink/70">
        Support content isn’t part of this prototype yet. Add contact details and FAQs here once they’re confirmed.
      </p>
      <Link href="/list" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">Browse products</Link>
    </main>
  );
}
