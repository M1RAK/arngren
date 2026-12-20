import Link from "next/link";

export default function ProfilePage() {
  return (
    <main className="mx-auto min-h-[50vh] max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">Accounts are not part of this prototype</h1>
      <p className="mx-auto mt-4 max-w-xl text-ink/70">
        This redesign focuses on product discovery and the shopping experience. Sign-in and customer accounts can be added when a real commerce backend is selected.
      </p>
      <Link href="/list" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">Browse products</Link>
    </main>
  );
}
