"use client";
import Link from "next/link";
import { useState } from "react";
export default function Menu() {const [open,setOpen]=useState(false);return <div><button aria-label="Toggle menu" onClick={()=>setOpen((value)=>!value)} className="text-2xl">☰</button>{open&&<div className="absolute left-0 top-full z-50 flex w-full flex-col gap-5 border-b bg-white p-6 text-lg shadow-lg"><Link onClick={()=>setOpen(false)} href="/list">Shop all</Link><Link onClick={()=>setOpen(false)} href="/list?cat=electric-vehicles">Electric vehicles</Link><Link onClick={()=>setOpen(false)} href="/list?cat=electronics">Electronics</Link><Link onClick={()=>setOpen(false)} href="/list?cat=tools-workshop">Tools & workshop</Link></div>}</div>}
