import type { Product } from "@/types/catalog";
import type { Locale } from "./messages";
const nb:Record<string,{name:string;subtitle?:string;description:string}>={
"ev-k-porsche":{name:"Elektrisk Porsche-inspirert barnebil, 2-seter, 24 V/180 W",subtitle:"Børsteløs motor, separat gass- og bremsepedal",description:"Arngren omtaler denne som markedets største elektriske barnebil. Børsteløs motor på 24 V/180 W, luftfylte gummihjul, skinnseter og dører som kan åpnes. Passer barn fra omtrent 5 år og opp til små voksne. Hastigheten kan begrenses."},
"ev-fb-1500":{name:"Elektrisk fatbike 48 V/1500 W",subtitle:"Børsteløs motor, litiumbatteri, opptil 70 km/t",description:"Elektrisk sykkel med brede dekk, børsteløs motor på 48 V/1500 W og litiumbatteri. Arngren oppgir toppfart på opptil 70 km/t og rekkevidde på omtrent 130 km."},
"toy-004":{name:"Torro RC-stridsvogn i metall, 55 cm",subtitle:"Skyter BB-kuler, omtrent 25 m",description:"Stor radiostyrt stridsvogn i metall med luftkanon som skyter BB-kuler. Oppført fra NOK 2 998. RC- og hobbyprodukter er ikke leker og er ikke beregnet for barn under 12 år uten tilsyn av en voksen."},
"tl-001":{name:"Luftjekk til bil eller båt",subtitle:"Løftes ved hjelp av eksosgassen",description:"Pneumatisk jekk som drives av kjøretøyets eksos. Arngrens sider oppgir ulik løftekapasitet (3, 4,2 og 4,5 tonn) og pris. Bekreft modell før bestilling."},
"ev-k-q7":{name:"Audi Q7 SUV, 2-seter, elektrisk barnebil",description:"Lisensiert Audi Q7 for barn fra 1–7 år, med gummihjul, uavhengig fjæring på alle fire hjul, fjernkontroll og bryter på dashbordet for å deaktivere fjernkontrollen. Leveres med 230 V-lader."},
"ev-k-g63":{name:"Mercedes G63 AMG 6×6, elektrisk barnebil",description:"Sekshjulsdrevet pickup med lasteplan som kan gjøres om til sete og ekstern gasspedal slik at en voksen kan styre farten. Plass til to barn opp til omtrent 6–7 år og én tenåring eller voksen, eller fire barn."},
"ev-k-defender4wd":{name:"Land Rover Defender 4WD, 2-seter, elektrisk barnebil",description:"Lisensiert Land Rover-design med fire motorer, stort 12 V/20 Ah-batteri, 2,4 GHz-fjernkontroll med nødstopp og Bluetooth-stereo. Grønn eller oransje."},
"ev-k-willy":{name:"Willys-inspirert elektrisk jeep med firehjulstrekk, 3 seter",description:"Detaljert jeep i Willys-stil med sammenleggbar frontrute, støtfanger i aluminium, reservehjul og tre polstrede skinnseter. Passer barn fra omtrent 2 til 10–11 år."},
"ev-k-300s":{name:"Mercedes 300S, 2-seter, elektrisk barnebil",description:"Klassisk toseter for barn fra 1–7 år, med skinnseter, gummihjul og fjernkontroll."},
"ev-k-corvette":{name:"Corvette Stingray 1963, elektrisk barnebil",description:"Lisensiert Stingray-cabriolet fra 1963 med ekstra brede dekk, kromdetaljer, myk start og 2,4 GHz-fjernkontroll. Stor énpersonsmodell som også har plass til to små barn."},
"ev-002":{name:"Elektrisk firehjuling (ATV)",subtitle:"Godkjent for vei med skilt",description:"Elektrisk ATV oppført blant Arngrens veigodkjente kjøretøy. Kilden viser flere priser avhengig av modell. Bekreft variant før bestilling."},
"ev-a-48v":{name:"Elektrisk ATV 48 V/1000 W for barn og ungdom",description:"Kraftig elektrisk ATV for alderen 4–12 år, med luftfylte gummidekk og tre hastigheter."},
"ev-a-36v":{name:"Elektrisk ATV 36 V/800 W for barn",description:"Mellomstor elektrisk ATV for barn fra omtrent 3–9/10 år, med luftfylte dekk og tre hastigheter."},
"ev-a-large":{name:"Stor elektrisk ATV 48 V/1000 W for ungdom og voksne",description:"Stor elektrisk ATV for alderen 6 år og oppover, også for voksne, med luftfylte dekk."},
"ev-005":{name:"Elektrisk sykkel",subtitle:"Fra NOK 7 998, enkelte modeller med punkteringsfrie dekk",description:"Elektriske sykler fra NOK 7 998. Arngren lister flere modeller, blant annet noen med punkteringsfrie dekk og skivebremser. Bekreft modell og pris."},
"ev-fb-pink":{name:"Rosa elektrisk fatbike 48 V/1000 W",description:"Fatbike med 48 V/1000 W motor og hydrauliske bremser, i rosa. Oppgitt toppfart er 50–60 km/t."},
"ev-fb-fold":{name:"Sammenleggbar elektrisk fatbike 48 V",description:"Sammenleggbar fatbike med børsteløs motor og litiumbatteri. Finnes i versjoner på 250 W, 500 W eller 750 W."},
"ev-3hjul":{name:"Elektrisk trehjulssykkel i dansk design",description:"Stabil elektrisk trehjulssykkel designet og produsert i Danmark, med store hjul."},
"ev-whizzy":{name:"Elektrisk scooter-sykkel, litium, 48 V/500 W toppeffekt",description:"Børsteløs 48 V-motor med litiumbatteri. Toppfart omtrent 40 km/t."},
"ev-001":{name:"Elektrisk scooter 5000 W",subtitle:"Godkjent for offentlig vei",description:"Elektrisk scooter på 5000 W, oppført som godkjent for offentlig vei. Bekreft modell og pris."},
"ev-harley":{name:"Elektrisk scooter i Harley-stil, 60 V/1500 W, med skilt",description:"Børsteløs elektrisk scooter med litiumbatteri og skilt. Rekkevidde 80 eller 140 km avhengig av batteri, toppfart omtrent 45–50 km/t."},
"ev-moped":{name:"Elektrisk moped",subtitle:"Litium- eller blybatteri",description:"Elektriske mopeder med skilt i flere utførelser. Oppført fra NOK 12 998."},
"ev-cabeasy":{name:"Elektrisk trehjuls mopedbil (CabEasy)",description:"Godkjent for tre personer. Hastighet 45 km/t og rekkevidde 70 km."},
"ev-zero":{name:"Elektrisk mopedbil, uten krav om bilførerkort",description:"Mopedbil til NOK 39 998. Kan kjøres fra 16 år med mopedbilførerbevis eller fra 18 år med vanlig førerkort. Hastighet 50 km/t."},
"ev-003":{name:"Elektrisk Jeep, 2 eller 4 seter",subtitle:"Godkjent for offentlig vei, 10 000 W",description:"Elektrisk Jeep med to eller fire seter, godkjent for kjøring på vei."},
"ev-004":{name:"Elektrisk Hummer H3",subtitle:"Toppfart 120 km/t",description:"Veigodkjent elektrisk kjøretøy i Hummer H3-stil med to eller fire seter."},
"ev-moke":{name:"Elektrisk Moke, 4 seter, med skilt",description:"Elektrisk Moke med fire seter og skilt. Hastighet 70–80 km/t og rekkevidde 160 km."},
"ev-porsche":{name:"Elektrisk Porsche",subtitle:"Toppfart 250 km/t",description:"Elektrisk Porsche oppført fra NOK 399 890. 0–100 km/t på 4,9 sekunder og rekkevidde på omtrent 300 km."},
"el-001":{name:"Stemmeoversetter, 29 og 44 språk",description:"Lommeoversetter med tale. Arngren lister modeller med 29, 40 og 44 språk fra NOK 298–398."},
"el-002":{name:"Akselerasjonsmåler for bil",description:"Måler 0–100 km/t, hestekrefter, dreiemoment og turtall."},
"el-003":{name:"Belyst bilkompass, klokke og termometer",description:"Kompakt kompass med lys, klokke og temperaturmåling for bil og båt."},
"el-bikecomp":{name:"Trådløs sykkelcomputer med pulsmåler",description:"Trådløs sykkelcomputer med pulsmåling."},
"el-h3":{name:"H3-tritiumklokke i titan, Navy SEAL",description:"Titaniumsklokke med selvlysende tritiummarkører."},
"el-vrtrain":{name:"VR 3D-togsimulator for PC",description:"Virtuell togmodell for PC."},
"el-alko":{name:"Nøkkelring med alkometer",description:"Alkometer på nøkkelring."},
"el-converter":{name:"Spenningsomformer 230 V → 110 V AC",description:"Konverterer norsk nettspenning til 110 V for kompatible apparater."},
"el-004":{name:"Digitale kikkerter med kamera og LCD",subtitle:"Utgått",description:"Merket «Utgått» hos Arngren. Kontakt Arngren om mulige erstatningsprodukter."},
"toy-003":{name:"Star Wars R2-D2-projektorklokke med lyd",subtitle:"Utgått",description:"Merket «Utgått» hos Arngren."},
"toy-pleo":{name:"Pleo-robotdinosaur",subtitle:"Utgått",description:"Merket «Utgått» hos Arngren."},
"tl-ecu":{name:"Fordelere og styreenheter til biler",description:"Tenningsfordelere og motorstyreenheter."},
"tl-sealant":{name:"Lakkforsegling med rengjøringsmiddel til bil",description:"Lakkforsegling av høy kvalitet med rengjøringsmiddel."},
"tl-led":{name:"Oppladbar LED-lykt (Cree) med 12 V billader",description:"Markedsført som verdens kraftigste oppladbare LED-lykt."},
"tl-snowblower":{name:"Snøfreser Snowpro 13 hk med belter",description:"Bensindrevet snøfreser på 13 hk med beltedrift og kastelengde på 15 meter."},
"out-scope":{name:"Zoomkikkert / teleskop 20–125×, 2 × 80 mm",description:"Stor zoomkikkert med to linser på 80 mm."},
"out-solar":{name:"Solcellepakker",description:"Komplette solcellepakker, for eksempel en standardpakke på 200 W."},
"out-snowpetrol":{name:"Bensindrevet snøscooter SnowMax 200, firetakt",description:"Stor snøscooter for barn og ungdom, stor nok for voksne. Elektrisk start og snorstart, varmeholker og 60 km/t."},
"out-snowel":{name:"Elektrisk snøscooter for barn og ungdom",description:"Elektrisk snøscooter på 36 V/350 W med skivebrems og litiumbatteri."},
"toy-001":{name:"Torro RC Tiger-stridsvogn, 1:16",description:"Radiostyrt Tiger-stridsvogn med metalldeler, lyd og røyk. Hobbyprodukt for voksne."},
"toy-002":{name:"Roboraptor",description:"Robotdinosaur på 80 cm."},
"toy-robosapien":{name:"Robosapien X",description:"Menneskelignende hobbyrobot."},
"toy-mip":{name:"Selvbalanserende robot (MiP)",description:"Autonom, selvbalanserende robot."},
"toy-arm":{name:"Robotarm-sett",description:"Byggesett for en robotarm som kan styres via RC eller PC."},
"toy-willy":{name:"Willy på eventyr: 8 klassiske tegneserier (44 sider)",description:"Åtte klassiske tegneseriefortellinger i farger, på norsk."},
"home-mower":{name:"Bensindrevet gressklipper 6,7 hk",description:"Selvgående bensindrevet gressklipper på 6,7 hk."},
"home-tiles":{name:"Bildefliser til bad og kjøkken",description:"Dekorative bildefliser i veggmaleri-stil."},
"sf-egg":{name:"Ecosphere lukket akvarium",description:"Forseglet økosystem i glass."},
"sf-vane":{name:"Vindfløy i flyform, 60 cm, med lys og solceller",description:"Dekorativ vindfløy formet som et fly."},
"sf-rocket":{name:"Rakettfly med rekkevidde opp til 600 m",description:"Modellrakettfly."},
"sf-heli":{name:"Byggesett for toseters helikopter",description:"Helikopter i byggesett for entusiaster som vil bygge selv."}
};
const specLabels:Record<string,string>={Motor:"Motor",Motors:"Motorer",Battery:"Batteri",Speed:"Hastighet","Top speed":"Topphastighet","Run time":"Driftstid","Charge time":"Ladetid","Max load":"Maks belastning",Size:"Størrelse",Weight:"Vekt",Brakes:"Bremser",Extras:"Ekstrautstyr",Colour:"Farge",Color:"Farge",Colours:"Farger",Colors:"Farger",Length:"Lengde",Material:"Materiale",Weapon:"Våpen",Brand:"Merke",Use:"Bruksområde","Listed capacity":"Oppgitt kapasitet","Price range on site":"Prisintervall på nettstedet","Vehicle type":"Kjøretøytype",Wheels:"Hjul",Approval:"Godkjenning",Speeds:"Hastigheter",Range:"Rekkevidde",Design:"Design",Origin:"Opprinnelse",Passengers:"Passasjerer","Minimum age":"Minstealder",Power:"Effekt",Seats:"Seter",Languages:"Språk","Price range":"Prisintervall",Measures:"Måler",Functions:"Funksjoner",Type:"Type",Case:"Urkasse",Lighting:"Belysning",Platform:"Plattform",Input:"Inngang",Output:"Utgang",Camera:"Kamera",Screen:"Skjerm",Theme:"Tema",Sensors:"Sensorer",Engine:"Motor","Throw distance":"Kastelengde",Drive:"Drift",Zoom:"Zoom",Aperture:"Blenderåpning",Example:"Eksempel","Fuel use":"Drivstofforbruk",Scale:"Skala",Control:"Styring",Features:"Funksjoner",Pages:"Sider",LED:"LED",Charging:"Lading",Altitude:"Høyde"};
const productTypes:Record<string,string>={"Kids' electric cars":"Elektriske barnebiler","Electric ATVs":"Elektriske ATV-er","E-bikes & fatbikes":"Elsykler og fatbikes","Scooters & mopeds":"Scootere og mopeder","Road-approved vehicles":"Veigodkjente kjøretøy","RC models":"RC-modeller","Lifting & jacks":"Løfteutstyr og jekker","Car & motoring":"Bil og motor",Gadgets:"Dingser",Watches:"Klokker","Power & chargers":"Strøm og ladere",Optics:"Optikk","Car parts":"Bildeler","Car care":"Bilpleie",Lighting:"Belysning","Garden machines":"Hagemaskiner",Solar:"Solenergi",Snowmobiles:"Snøscootere",Robots:"Roboter",Books:"Bøker",Decor:"Dekor",Curiosities:"Kuriositeter",Collectibles:"Samleobjekter"};
const ageLabels:Record<string,string>={"5 years – small adults":"5 år til små voksne","1–7 years":"1–7 år","About 1–7 years":"Omtrent 1–7 år","4–12 years":"4–12 år","3–10 years":"3–10 år","6 years – adults":"6 år til voksne","12+":"12 år og oppover","12+ (adult supervision under 12)":"12 år og oppover (voksent tilsyn under 12 år)","16 years":"16 år","About 2–7 years (plus 1 older passenger)":"Omtrent 2–7 år (pluss én eldre passasjer)","2 – about 10/11 years":"2 til omtrent 10–11 år","Children (2 seats)":"Barn (2 seter)"};
const licenceLabels:Record<string,string>={"Check licence rules for the model":"Kontroller førerkortkravene for modellen","Moped licence / 16 years":"Mopedførerbevis / 16 år","16 years + moped-car licence, or 18 + licence":"16 år + mopedbilførerbevis, eller 18 år + førerkort"};
export function localizeProductType(name:string,locale:Locale):string { return locale === "nb" ? (productTypes[name] ?? name) : name; }
export function localizeProduct(product:Product,locale:Locale):Product {
 if(locale==="en") return product;
 const translated={...product,...(nb[product.id]??{})};
 return {...translated,productType:translated.productType?(productTypes[translated.productType]??translated.productType):undefined,ageRange:translated.ageRange?(ageLabels[translated.ageRange]??translated.ageRange):undefined,licence:translated.licence?(licenceLabels[translated.licence]??translated.licence):undefined,specifications:Object.fromEntries(Object.entries(translated.specifications).map(([key,value])=>[specLabels[key]??key,value]))};
}
export function localizeCategories<T extends {id:string;name:string;description:string}>(items:T[],locale:Locale):T[]{if(locale==="en")return items;const map:Record<string,[string,string]>={"electric-vehicles":["Elektriske kjøretøy","Elektriske barnebiler, ATV-er, elsykler, scootere, mopeder og veigodkjente elbiler."],electronics:["Elektronikk","Dingser, oversettere, bilinstrumenter og nyttig elektronikk."],"tools-workshop":["Verktøy og verksted","Luftjekker, bilpleieprodukter og praktisk verkstedutstyr."],"outdoor-leisure":["Friluft og fritid","Teleskoper, solenergi og vinteraktiviteter."],"toys-hobbies":["Leker og hobby","RC-modeller, roboter og hobbyutstyr for nysgjerrige voksne og barn."],"home-garden":["Hjem og hage","Nyttig utstyr og spesielle ting til hjem og hage."],"special-finds":["Spesielle funn","Raketter, lukkede økosystemer og andre ting du ikke finner overalt."]};return items.map(x=>map[x.id]?{...x,name:map[x.id][0],description:map[x.id][1]}:x);}
