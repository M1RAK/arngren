"use client";
import { createContext, useContext } from "react";
import { translate, type Locale } from "./messages";
const LocaleContext = createContext<Locale>("nb");
export function LocaleProvider({locale,children}:{locale:Locale;children:React.ReactNode}) { return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>; }
export function useLocale(){return useContext(LocaleContext);}
export function useT(){const locale=useLocale();return (key:string)=>translate(locale,key);}
