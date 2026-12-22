import Link from "next/link";
import { headers } from "next/headers";
import { translate } from "@/i18n/messages";

export default function ProfilePage() {
  const locale = headers().get("x-arngren-locale") === "en" ? "en" : "nb";
  return (
    <main className="mx-auto min-h-[50vh] max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">{translate(locale, "noAccounts")}</h1>
      <p className="mx-auto mt-4 max-w-xl text-ink/70">
        {translate(locale, "accountCopy")}
      </p>
      <Link href="/list" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white">{translate(locale, "browseProducts")}</Link>
    </main>
  );
}
