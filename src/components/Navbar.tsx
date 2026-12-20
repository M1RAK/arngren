import Link from "next/link";
import Menu from "./Menu";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";
export default function Navbar() {
 return <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 md:px-8"><div className="md:hidden"><Menu/></div><Link href="/" className="shrink-0 text-2xl font-black tracking-tight">ARNGREN<span className="text-orange-600">.</span></Link><nav className="hidden items-center gap-6 text-sm font-medium lg:flex"><Link href="/list">Shop all</Link><Link href="/list?cat=electric-vehicles">Electric vehicles</Link><Link href="/list?cat=electronics">Electronics</Link><Link href="/list?cat=tools-workshop">Tools</Link></nav><div className="hidden max-w-md flex-1 md:block"><SearchBar/></div><NavIcons/></div><div className="border-t px-4 py-2 md:hidden"><SearchBar/></div></header>;
}
