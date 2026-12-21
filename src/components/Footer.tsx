import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8">
        <div>
          <Link href="/" className="text-2xl font-extrabold tracking-wide">ARNGREN<span className="text-brand">.</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">Electronics, vehicles, tools and more – all in one place.</p>
        </div>
        <div>
          <h2 className="font-semibold">Explore</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/list">All products</Link>
            <Link href="/list?cat=electric-vehicles">Electric vehicles</Link>
            <Link href="/list?cat=electronics">Electronics</Link>
            <Link href="/list?cat=outdoor-leisure">Outdoor &amp; leisure</Link>
          </div>
        </div>
        <div>
          <h2 className="font-semibold">Prototype notice</h2>
          <p className="mt-4 text-sm leading-6 text-white/60">
            This is an independent frontend redesign concept. Product information and prices were copied from arngren.net on 20 Dec 2026 and may be out of date. Orders are not processed through this prototype.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Arngren redesign concept. Independent prototype.
      </div>
    </footer>
  );
}
