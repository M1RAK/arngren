import type { Product } from "@/types/catalog";

/**
 * Enriched from arngren.net pages checked on 20 Dec 2026 (home, /eltrack, /elbil-barn-flest-1,
 * /elektronikk, /kjop). Prices are the NOK prices shown on those pages. The source warns that
 * "several products may be discontinued or have gone up in price", so availability stays
 * "unverified" (= confirmed by Arngren when the order is processed). Items the source marks
 * "Utgått" are "discontinued". See DATA-NOTES.md for conflicting prices between pages.
 */
const UPDATED = "2026-12-20T00:00:00.000Z";
const kr = (n: number) => n * 100;
const img = (path: string, host = "arngren.net") => `https://${host}/sitebuilder/images/${path}`;

const SRC = {
  kids: "https://arngren.net/elbil-barn-flest-1.html",
  atv: "http://www.arngren.net/elektrisk-atv.html",
  fat: "https://arngren.net/elsykkel-3hjul-1.html",
  bike: "https://arngren.net/sykkel.html",
  moped: "https://arngren.net/el-scooter-b.html",
  eltrack: "http://www.arngren.net/eltrack.html",
  electronics: "http://www.arngren.net/elektronikk.html",
};

type Req = "id" | "slug" | "name" | "description" | "categoryId" | "priceMinor" | "specifications";
type Seed = Pick<Product, Req> & Partial<Omit<Product, Req | "images">> & { image?: string };

const make = ({ image, ...p }: Seed): Product => ({
  sku: `AR-${p.id.toUpperCase()}`,
  brand: "Arngren",
  currency: "NOK",
  availability: "unverified",
  condition: "new",
  tags: [],
  createdAt: UPDATED,
  updatedAt: UPDATED,
  ...p,
  images: [{ src: image ?? "/product.png", alt: p.name }],
});

const KIDS = "Kids' electric cars";
const ATV = "Electric ATVs";
const BIKE = "E-bikes & fatbikes";
const SCOOT = "Scooters & mopeds";
const ROAD = "Road-approved vehicles";

export const products: Product[] = [
  // ---- Featured (homepage shows the first four) ----
  make({
    id: "ev-k-porsche", slug: "kids-electric-porsche-24v", itemNo: "9987", name: "Porsche-style electric car, 2-seater, 24V/180W",
    subtitle: "Brushless motor, separate throttle and brake pedals",
    description: "Billed by Arngren as the largest electric car for children on the market. Brushless 24V/180W motor, pneumatic rubber wheels, leather seats and doors that open. Fits children from about 5 years up to small adults; speed can be locked low.",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(8998), ageRange: "5 years – small adults", shippingPriceMinor: kr(998),
    specifications: { "Motor": "24 V / 180 W brushless", "Battery": "24 V / 7 Ah (upgradable), removable", "Speed": "5–18 km/h (lockable)", "Run time": "About 1–2 h", "Charge time": "4–6 h", "Max load": "120 kg", "Size": "174 × 104 × 66 cm", "Weight": "58 kg", "Brakes": "Foot brake, disc brakes, handbrake", "Extras": "Key start, MP3/USB/AUX/Bluetooth, LED lights, steel frame", "Colour": "Red" },
    tags: ["porsche", "kids", "ride-on"], featured: true, sourceUrl: SRC.kids,
    image: img("elbil-porsche-IMG_4627_1772x1772-600x600.jpg"),
  }),
  make({
    id: "ev-fb-1500", slug: "electric-fatbike-48v-1500w", name: "Electric fatbike 48V/1500W",
    subtitle: "Brushless motor, lithium battery, up to 70 km/h",
    description: "Fat-tyre electric bike with a 48 V / 1500 W brushless motor and lithium battery. Arngren lists a top speed of up to 70 km/h and a range of about 130 km. Smaller 500 W and 1000 W versions and a foldable model are also listed.",
    categoryId: "electric-vehicles", productType: BIKE, priceMinor: kr(15998), priceFrom: true,
    specifications: { "Motor": "48 V / 1500 W brushless", "Battery": "Lithium", "Top speed": "Max. 70 km/h", "Range": "About 130 km" },
    tags: ["fatbike", "ebike"], featured: true, sourceUrl: SRC.fat,
    image: img("elsykke-fatbike-stor-84760_Fat_bike_1000w_48v_2018mod_n__med_Hydraulisk_1-600x399.jpg", "www.arngren.net"),
  }),
  make({
    id: "toy-004", slug: "torro-rc-tank-metal-55cm", name: "Torro RC tank, metal, 55 cm", subtitle: "Shoots BB pellets, about 25 m",
    description: "Large metal RC tank with an air cannon that fires BB pellets. Listed from NOK 2,998. RC & hobby products are not toys and are not meant for children under 12 unless an adult is present.",
    categoryId: "toys-hobbies", productType: "RC models", priceMinor: kr(2998), priceFrom: true, ageRange: "12+ (adult supervision under 12)",
    specifications: { "Length": "55 cm", "Material": "Metal", "Weapon": "Air cannon, BB pellets, about 25 m", "Brand": "Torro" },
    tags: ["rc", "tank", "torro"], featured: true, sourceUrl: "https://arngren.net/RC.html",
    image: img("rctank-torro-14097_14097_20170317113109469-163x164.jpg"),
  }),
  make({
    id: "tl-001", slug: "portable-air-jack", name: "Air jack for car or boat", subtitle: "Lifts with your exhaust gas",
    description: "Pneumatic jack powered by the vehicle's exhaust. Arngren's pages disagree on capacity (3, 4.2 and 4.5 tonnes) and price, so confirm the model before ordering.",
    categoryId: "tools-workshop", productType: "Lifting & jacks", priceMinor: kr(799), priceFrom: true,
    specifications: { "Use": "Car or boat, powered by engine exhaust", "Listed capacity": "3 – 4.5 tonnes (varies by page)", "Price range on site": "NOK 799 – 998" },
    tags: ["air jack", "car", "boat"], featured: true, sourceUrl: "http://www.arngren.net/luft-jekk.html",
    image: img("Luft-Jekk-stort.828852_AB_00_FB.EPS-176x105.jpg"),
  }),

  // ---- Kids' electric cars ----
  make({
    id: "ev-k-q7", featured: true, slug: "kids-electric-audi-q7", itemNo: "0807", name: "Audi Q7 SUV, 2-seater, kids' electric car",
    description: "Licensed Audi Q7 for ages 1–7 with rubber wheels, independent springs on all four wheels, remote control and a switch to disable the remote on the dashboard. Comes with 230 V charger.",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(2998), compareAtPriceMinor: kr(3998), ageRange: "1–7 years", shippingOnRequest: true,
    specifications: { "Motors": "2 × 12 V / 2 × 35 W", "Battery": "12 V / 7 Ah", "Speed": "3 speeds (2 forward, 1 reverse), max ~7 km/h", "Run time": "About 60 min", "Charge time": "4–6 h", "Size": "133 × 67 × 56 cm", "Weight": "24 kg", "Max load": "35 kg (tested to 45 kg)", "Extras": "Seat belt, LED driving lights, MP3 input, battery indicator", "Colour": "White" },
    tags: ["audi", "kids"], sourceUrl: SRC.kids, image: img("elbil-Q7black_11_-p-600x399.jpg"),
  }),
  make({
    id: "ev-k-g63", featured: true, slug: "kids-electric-mercedes-g63-6wd", itemNo: "1262", name: "Mercedes G63 AMG 6×6, kids' electric car",
    description: "Six-wheel-drive pickup with a load bed that converts to a seat and an external throttle pedal so an adult can control the speed. Room for two children up to about 6–7 years plus one teen or adult, or four children.",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(4998), shippingOnRequest: true, ageRange: "About 2–7 years (plus 1 older passenger)",
    specifications: { "Motors": "6 × 35 W (210 W)", "Battery": "12 V / 14 Ah", "Run time": "About 1.5–2 h", "Top speed": "6–7 km/h", "Max load": "100 kg", "Size": "150 × 86 × 77 cm", "Weight": "37 kg net / 46 kg gross", "Colours": "Red (1262), black (1264), white (1268)" },
    tags: ["mercedes", "6wd"], sourceUrl: SRC.kids, image: img("elbil-stor5-796_1604737575-600x600.jpg"),
  }),
  make({
    id: "ev-k-defender4wd", slug: "kids-electric-land-rover-defender-4wd", itemNo: "1230", name: "4WD Land Rover Defender, 2-seater, kids' electric car",
    description: "Licensed Land Rover look with four motors, large 12 V / 20 Ah battery, 2.4 GHz remote with emergency stop and Bluetooth stereo. Green (1230) or orange (1240).",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(4398), compareAtPriceMinor: kr(4798), shippingPriceMinor: kr(998), ageRange: "Children (2 seats)",
    specifications: { "Motors": "4 × 12 V / 4 × 35 W (4WD)", "Battery": "12 V / 20 Ah", "Run time": "About 2–3 h", "Remote": "2.4 GHz, emergency stop, out-of-range stop", "Extras": "Bluetooth stereo, LED voltage meter, opening doors and bonnet", "Colours": "Green, orange" },
    tags: ["land rover", "4wd"], sourceUrl: SRC.kids, image: img("elbil-defender-lG2PWdts-160x160.jpg"),
  }),
  make({
    id: "ev-k-willy", slug: "kids-electric-willy-jeep-4wd-3-seat", itemNo: "9918", name: "Willy-type 4WD electric jeep, 3 seats",
    description: "Detailed Willys-style jeep with folding windscreen, aluminium front bumper, spare wheel and three padded leather seats. Fits children from about 2 to 10–11 years.",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(5998), compareAtPriceMinor: kr(6998), shippingPriceMinor: kr(998), ageRange: "2 – about 10/11 years",
    specifications: { "Motors": "4 × 12 V / 4 × 45 W", "Battery": "12 V / 14 Ah, removable", "Run time": "About 2 h", "Speed": "About 8–9 km/h (source unsure)", "Max load": "100 kg", "Size": "163 × 83 × 82 cm", "Weight": "37 kg", "Extras": "Remote 2.4 GHz, Bluetooth, USB/MP3, shock absorbers, LCD battery indicator", "Colour": "Green" },
    tags: ["willy", "jeep"], sourceUrl: SRC.kids, image: img("elbil-WILLY-435_1769773702-600x400.jpg"),
  }),
  make({
    id: "ev-k-300s", slug: "kids-electric-mercedes-300s", itemNo: "0004", name: "Mercedes 300S, 2-seater, kids' electric car",
    description: "Classic two-seater for ages 1–7 with leather seats, rubber wheels and remote control.",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(2998), ageRange: "1–7 years", shippingOnRequest: true,
    specifications: { "Motors": "2 × 12 V / 2 × 35 W", "Battery": "12 V / 8 Ah", "Size": "133 × 64 × 37 cm", "Wheels": "Rubber", "Seats": "Leather", "Remote": "Yes" },
    tags: ["mercedes"], sourceUrl: SRC.kids, image: img("elbil-mercedes-300s-merc_300s_car_01_large-992x669.jpg"),
  }),
  make({
    id: "ev-k-corvette", slug: "kids-electric-corvette-stingray-1963", itemNo: "0645", name: "Corvette Stingray 1963, kids' electric car",
    description: "Licensed (GM) 1963 Stingray convertible with extra-wide tyres, chrome details, soft start and 2.4 GHz remote. Large single seater that also fits two small children.",
    categoryId: "electric-vehicles", productType: KIDS, priceMinor: kr(3298), ageRange: "About 1–7 years", shippingOnRequest: true,
    specifications: { "Motors": "2 × 12 V / 2 × 35 W", "Battery": "12 V / 7 Ah", "Speed": "About 3 and 5.5 km/h", "Size": "130 × 71 × 53 cm", "Weight": "21 kg", "Load": "About 35–40 kg", "Extras": "Seat belt, start button, horn, music, USB", "Colour": "Red" },
    tags: ["corvette"], sourceUrl: SRC.kids, image: img("elbil-corvette-1b5fccd99714683292e7dc928df9ec2efb29b2e3-397x257.jpg"),
  }),

  // ---- Electric ATVs ----
  make({
    id: "ev-002", slug: "electric-atv-four-wheel", name: "Electric 4-wheel ATV", subtitle: "Approved for the road with plates",
    description: "Electric ATV listed under Arngren's road-approved vehicles. The source shows several prices for ATVs (NOK 49,980, 59,998 and 79,998) depending on model, so confirm the version.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(49980), roadLegal: true, shippingOnRequest: true,
    specifications: { "Vehicle type": "Electric ATV", "Wheels": "4", "Approval": "Road approved (plates)", "Price range on site": "NOK 49,980 – 79,998" },
    tags: ["atv", "electric"], featured: false, sourceUrl: SRC.eltrack, image: img("ATVeE.sav2-190x145.jpg", "www.arngren.net"),
  }),
  make({
    id: "ev-a-48v", slug: "kids-electric-atv-48v-1000w", itemNo: "0651", name: "Electric ATV 48V/1000W for children & youth",
    description: "Powerful electric ATV for ages 4–12 with pneumatic rubber tyres and three speeds. Available in several colours (item numbers 0651-G, -R, -B, -O).",
    categoryId: "electric-vehicles", productType: ATV, priceMinor: kr(5998), ageRange: "4–12 years", shippingOnRequest: true,
    specifications: { "Motor": "48 V / 1000 W", "Battery": "48 V / 20 Ah", "Size": "106 × 70 × 69 cm", "Wheels": "Pneumatic rubber", "Speeds": "3" },
    tags: ["atv"], sourceUrl: SRC.atv, image: img("ATV-CE.B1017620521-300x234.jpg"),
  }),
  make({
    id: "ev-a-36v", slug: "kids-electric-atv-36v-800w", itemNo: "1061", name: "Electric ATV 36V/800W for children",
    description: "Mid-size electric ATV for ages 3–9/10 with pneumatic tyres and three speeds.",
    categoryId: "electric-vehicles", productType: ATV, priceMinor: kr(4998), ageRange: "3–10 years", shippingOnRequest: true,
    specifications: { "Motor": "36 V / 800 W", "Battery": "36 V / 12 Ah", "Wheels": "Pneumatic rubber", "Speeds": "3" },
    tags: ["atv"], sourceUrl: SRC.atv, image: img("ATV-CE.B1017620521-300x234.jpg"),
  }),
  make({
    id: "ev-a-large", slug: "electric-atv-large-48v-1000w", itemNo: "0690", name: "Large electric ATV 48V/1000W, youth & adults",
    description: "Large electric ATV for ages 6 through adults, with pneumatic tyres. Arngren's pages list this model at NOK 10,998 and also at 11,998 under a different item number.",
    categoryId: "electric-vehicles", productType: ATV, priceMinor: kr(10998), ageRange: "6 years – adults", shippingOnRequest: true,
    specifications: { "Motor": "48 V / 1000 W", "Battery": "48 V / 20 Ah", "Size": "155 × 93 × 102 cm", "Wheels": "Pneumatic rubber" },
    tags: ["atv"], sourceUrl: SRC.atv, image: img("ATV-CE.B1017620521-300x234.jpg"),
  }),

  // ---- E-bikes & fatbikes ----
  make({
    id: "ev-005", slug: "electric-bicycle", name: "Electric bicycle", subtitle: "From NOK 7,998, puncture-free tyres on some models",
    description: "Electric bicycles from NOK 7,998. Arngren lists several models, including some with puncture-free tyres and disc brakes; confirm the exact model and price.",
    categoryId: "electric-vehicles", productType: BIKE, priceMinor: kr(7998), priceFrom: true,
    specifications: { "Vehicle type": "Electric bicycle", "Listed price": "From NOK 7,998" },
    tags: ["ebike"], sourceUrl: SRC.bike, image: "https://images.pexels.com/photos/20409349/pexels-photo-20409349/free-photo-of-yellow-electric-bike-with-baby-chair.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=900",
  }),
  make({
    id: "ev-fb-pink", featured: true, slug: "electric-fatbike-pink-1000w", name: "Electric fatbike 48V/1000W, pink",
    description: "48 V / 1000 W fatbike with hydraulic brakes in pink. Top speed listed at 50–60 km/h.",
    categoryId: "electric-vehicles", productType: BIKE, priceMinor: kr(22998), shippingOnRequest: true,
    specifications: { "Motor": "48 V / 1000 W", "Top speed": "50–60 km/h", "Brakes": "Hydraulic", "Colour": "Pink" },
    tags: ["fatbike"], sourceUrl: SRC.fat, image: img("elfatbike-rosa-84515_Fat_bike_1000w_48v_2018mod_n__med_Hydraulisk_1-600x399.jpg", "www.arngren.net"),
  }),
  make({
    id: "ev-fb-fold", slug: "electric-fatbike-foldable", name: "Foldable electric fatbike 48V",
    description: "Foldable fatbike with brushless motor and lithium battery in 250 W, 500 W or 750 W versions.",
    categoryId: "electric-vehicles", productType: BIKE, priceMinor: kr(12998), priceFrom: true,
    specifications: { "Motor": "48 V brushless, 250 / 500 / 750 W", "Battery": "Lithium", "Design": "Foldable" },
    tags: ["fatbike", "foldable"], sourceUrl: SRC.fat, image: img("elsykkel-lokket-ad14d070-549b-497a-93b7-682f4bf0f681-222x303.jpg"),
  }),
  make({
    id: "ev-3hjul", slug: "electric-3-wheel-bike", name: "3-wheel electric bike, Danish design",
    description: "Stable three-wheel electric bike designed and made in Denmark, with large wheels. Cargo and roofed variants are also listed.",
    categoryId: "electric-vehicles", productType: BIKE, priceMinor: kr(15998), priceFrom: true, newArrival: true,
    specifications: { "Wheels": "3", "Origin": "Designed and made in Denmark" },
    tags: ["3-wheel", "cargo"], sourceUrl: SRC.fat, image: "https://images.pexels.com/photos/957157/pexels-photo-957157.jpeg?w=1260&h=750&dpr=1",
  }),
  make({
    id: "ev-whizzy", slug: "electric-scooter-bike-lithium", name: "Electric scooter-bike, lithium, 48V/500W peak",
    description: "Brushless 48 V motor with lithium battery. Top speed about 40 km/h. The source lists it at NOK 9,998 and 12,998 on different pages.",
    categoryId: "electric-vehicles", productType: BIKE, priceMinor: kr(9998), 
    specifications: { "Motor": "48 V / 500 W peak, brushless", "Battery": "Lithium 20 Ah", "Top speed": "About 40 km/h" },
    tags: ["ebike"], sourceUrl: "https://arngren.net/sykkel-litium.html", image: img("elsykkel-s-85876_Whizzy_El_Sykkel_Es2_Norges_R_este_3-164x95.jpg"),
  }),

  // ---- Scooters & mopeds ----
  make({
    id: "ev-001", slug: "electric-scooter-5000w", name: "Electric scooter 5000W", subtitle: "Approved for public roads",
    description: "5000 W electric scooter marked as approved for public roads. Arngren shows NOK 29,998 on the vehicle page and a lower 'from' price on the home page, so confirm the model.",
    categoryId: "electric-vehicles", productType: SCOOT, priceMinor: kr(29998), roadLegal: true, licence: "Check licence rules for the model", shippingOnRequest: true,
    specifications: { "Power": "5000 W", "Approval": "Road approved", "Price range on site": "From NOK 13,998 / NOK 29,998" },
    tags: ["scooter"], sourceUrl: "http://www.arngren.net/el-scooter-n.html", image: "https://arngren.net/MOPEE.xm5000li-side-right-blue-250px.jpg",
  }),
  make({
    id: "ev-harley", featured: true, slug: "electric-scooter-harley-1500w", name: "Electric scooter, Harley style, 60V/1500W, with plates",
    description: "Brushless lithium scooter with electric-vehicle plates. Range 80 or 140 km depending on battery, speed about 45–50 km/h. Blue, yellow, black or red.",
    categoryId: "electric-vehicles", productType: SCOOT, priceMinor: kr(12998), roadLegal: true, licence: "Moped licence / 16 years", shippingOnRequest: true,
    specifications: { "Motor": "60 V / 1500 W brushless", "Battery": "Lithium 20 Ah", "Range": "80 or 140 km", "Speed": "About 45–50 km/h", "Colours": "Blue, yellow, black, red" },
    tags: ["scooter", "harley"], sourceUrl: SRC.fat, image: img("elscooter-med-skilt-86181_Harley_Scooter_1500w_60v_20AH_6-184x108.jpg"),
  }),
  make({
    id: "ev-moped", slug: "electric-moped", name: "Electric moped", subtitle: "Lithium or lead battery",
    description: "Electric mopeds with plates, in several styles. Listed from NOK 12,998 with lithium or lead battery options.",
    categoryId: "electric-vehicles", productType: SCOOT, priceMinor: kr(12998), priceFrom: true, roadLegal: true, licence: "16 years", shippingOnRequest: true,
    specifications: { "Battery": "Lithium or lead", "Age": "16 years" },
    tags: ["moped"], sourceUrl: SRC.moped, image: img("moped-12-img_3425_wbg_1-160x152.jpg"),
  }),
  make({
    id: "ev-cabeasy", slug: "electric-3-wheel-moped-car", name: "3-wheel electric moped car (CabEasy)",
    description: "Approved for three people. Speed 45 km/h and range 70 km. Offered at NOK 59,998.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(59998), roadLegal: true, licence: "16 years", newArrival: true, shippingOnRequest: true,
    specifications: { "Passengers": "3", "Speed": "45 km/h", "Range": "70 km", "Minimum age": "16 years" },
    tags: ["moped car"], sourceUrl: "https://arngren.net/elmoped-bil-300.html", image: img("elbil-moped-yBv7lcsbM-439x526.jpg", "www.arngren.net"),
  }),
  make({
    id: "ev-zero", slug: "electric-moped-car-licence-free", name: "Electric moped car, no car licence needed",
    description: "Moped car at NOK 39,998. Drivable from 16 with the moped-car licence, or from 18 with an ordinary licence. Speed 50 km/h.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(39998), roadLegal: true, licence: "16 years + moped-car licence, or 18 + licence", shippingOnRequest: true,
    specifications: { "Speed": "50 km/h", "Minimum age": "16 years with moped-car licence" },
    tags: ["moped car"], sourceUrl: "https://www.arngren.net/elmoped-bil.html", image: img("elmopedbil-zero-silver-600x471-563x440.jpg", "www.arngren.net"),
  }),

  // ---- Road-approved vehicles ----
  make({
    id: "ev-003", slug: "electric-jeep-two-or-four-seat", name: "Electric Jeep, 2 or 4 seats", subtitle: "Approved for public roads, 10,000 W",
    description: "Electric Jeep with two or four seats, approved for road use. Electric vehicles with plates pay no road, bom or ferry fees and may use bus lanes, according to Arngren.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(79998), roadLegal: true, shippingOnRequest: true,
    specifications: { "Power": "10,000 W", "Seats": "2 or 4", "Approval": "Road approved" },
    tags: ["jeep"], featured: false, sourceUrl: "http://www.arngren.net/jeep.html", image: img("JEEPE.B1007676975-367x367.jpg", "www.arngren.net"),
  }),
  make({
    id: "ev-004", slug: "electric-hummer-h3", name: "Electric Hummer H3", subtitle: "Top speed 120 km/h",
    description: "Road-approved electric Hummer H3-style vehicle with two or four seats.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(99998), priceFrom: true, roadLegal: true, shippingOnRequest: true,
    specifications: { "Top speed": "120 km/h", "Seats": "2 or 4" },
    tags: ["hummer"], sourceUrl: "https://www.arngren.net/hummer-h3.html", image: img("hummer.DSC01710_0-362x239.jpg", "www.arngren.net"),
  }),
  make({
    id: "ev-moke", slug: "electric-moke-4-seat", name: "Electric Moke, 4 seats, with plates",
    description: "Four-seat electric Moke with electric plates. Speed 70–80 km/h, range 160 km.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(89998), priceFrom: true, roadLegal: true, shippingOnRequest: true,
    specifications: { "Speed": "70–80 km/h", "Range": "160 km", "Seats": "4" },
    tags: ["moke"], sourceUrl: "http://www.arngren.net/elbil-moke.html", image: img("elmoke-New_Electric_Moke_With_EEC_Approval.jpg_220x220_1_-234x176.jpg"),
  }),
  make({
    id: "ev-porsche", slug: "electric-porsche", name: "Electric Porsche", subtitle: "Top speed 250 km/h",
    description: "Electric Porsche listed from NOK 399,890. 0–100 km/h in 4.9 s with a range of about 300 km.",
    categoryId: "electric-vehicles", productType: ROAD, priceMinor: kr(399890), priceFrom: true, roadLegal: true, shippingOnRequest: true,
    specifications: { "Top speed": "250 km/h", "0–100 km/h": "4.9 s", "Range": "300 km" },
    tags: ["porsche"], sourceUrl: "http://www.arngren.net/porsche.html", image: img("EL-Porsche.speed_959_2-166x125.jpg"),
  }),

  // ---- Electronics ----
  make({
    id: "el-001", slug: "forty-language-translator", name: "Voice translator, 29 & 44 languages",
    description: "Pocket voice translator. Arngren lists models with 29, 40 and 44 languages from NOK 298–398.",
    categoryId: "electronics", productType: "Gadgets", priceMinor: kr(298), priceFrom: true,
    specifications: { "Languages": "29 – 44, depending on model", "Price range": "NOK 298 – 398" },
    tags: ["translator"], featured: true, sourceUrl: SRC.electronics, image: "https://www.arngren.net/sitebuilder/images/oversetter.2-170x128.jpg",
  }),
  make({
    id: "el-002", slug: "car-acceleration-meter", name: "Car acceleration meter",
    description: "Measures 0–100 km/h, horsepower, torque and RPM. Prices on Arngren's pages vary between NOK 2,799 and 2,998.",
    categoryId: "electronics", productType: "Car & motoring", priceMinor: kr(2799), priceFrom: true,
    specifications: { "Measures": "0–100 km/h, HP, Nm, RPM" },
    tags: ["car", "meter"], sourceUrl: "http://www.arngren.net/akselerasjon.html", image: "https://www.arngren.net/sitebuilder/images/Gtechpro.SS-131x79.jpg",
  }),
  make({
    id: "el-003", slug: "illuminated-car-compass-clock-thermometer", name: "Illuminated car compass, clock & thermometer",
    description: "Compact compass with light, clock and temperature, for car and boat.",
    categoryId: "electronics", productType: "Car & motoring", priceMinor: kr(29),
    specifications: { "Functions": "Compass, clock, temperature", "Use": "Car and boat" },
    tags: ["compass"], sourceUrl: "http://www.arngren.net/kompass.html", image: "https://www.arngren.net/sitebuilder/images/Digital-compas.CE350-PIP-75x89.jpg",
  }),
  make({
    id: "el-bikecomp", slug: "wireless-bike-computer", name: "Wireless bike computer with heart-rate monitor",
    description: "Wireless cycling computer with pulse measurement.",
    categoryId: "electronics", productType: "Gadgets", priceMinor: kr(29),
    specifications: { "Type": "Wireless bike computer", "Extras": "Heart-rate monitor" },
    tags: ["bike"], sourceUrl: "http://www.arngren.net/sykkel-computer.html", image: "https://www.arngren.net/Sykkel-computer.LAV-a.JPG",
  }),
  make({
    id: "el-h3", featured: true, slug: "h3-tritium-watch-titanium", name: "H3 tritium watch, titanium, Navy SEAL", 
    description: "Titanium watch with self-illuminating tritium markers, listed from NOK 1,998.",
    categoryId: "electronics", productType: "Watches", priceMinor: kr(1998), priceFrom: true,
    specifications: { "Case": "Titanium", "Lighting": "Tritium" },
    tags: ["watch"], sourceUrl: "http://www.arngren.net/H3.html", image: "https://www.arngren.net/sitebuilder/images/H3-Ur_Titan_288_0-91x129.jpg",
  }),
  make({
    id: "el-vrtrain", slug: "vr-3d-train-pc", name: "VR 3D train simulator for PC",
    description: "Virtual train layout for the PC.", categoryId: "electronics", productType: "Gadgets", priceMinor: kr(99),
    specifications: { "Platform": "PC" }, tags: ["train", "pc"], sourceUrl: "http://www.arngren.net/vr-tog.html", image: "https://arngren.net/sitebuilder/images/VR-Tog2.rg2144.LAV-65x66.jpg",
  }),
  make({
    id: "el-alko", slug: "keychain-breathalyser", name: "Keychain breathalyser", description: "Alcohol tester on a keyring.",
    categoryId: "electronics", productType: "Gadgets", priceMinor: kr(139),
    specifications: { "Type": "Breath alcohol tester" }, tags: ["alcohol"], sourceUrl: "http://www.arngren.net/alkotester.html", image: "https://arngren.net/sitebuilder/images/Alkotester.LAV.Safe-Drive_2-93x75.jpg",
  }),
  make({
    id: "el-converter", slug: "voltage-converter-230-110", name: "Voltage converter 230 V → 110 V AC",
    description: "Converts Norwegian mains power for 110 V devices.", categoryId: "electronics", productType: "Power & chargers", priceMinor: kr(298),
    specifications: { "Input": "230 V AC", "Output": "110 V AC" }, tags: ["adapter"], sourceUrl: "http://www.arngren.net/adapter.html", image: img("OMFORMER-omformer-10-54755_1-173x173-109x109.jpg"),
  }),
  make({
    id: "el-004", slug: "digital-binocular-camera", name: "Digital binoculars with camera and LCD", subtitle: "Discontinued",
    description: "Marked 'Utgått' (discontinued) on Arngren. Contact Arngren about replacements.",
    categoryId: "electronics", productType: "Optics", priceMinor: kr(998), priceFrom: true, availability: "discontinued",
    specifications: { "Camera": "4.1 MP", "Screen": "LCD" }, tags: ["binoculars"], sourceUrl: "http://www.arngren.net/digital-kikkert.html", image: "https://www.arngren.net/sitebuilder/images/Digital-Kikkert.stor.B1000414482-132x132.jpg",
  }),
  make({
    id: "toy-003", slug: "star-wars-r2d2-projector-clock", name: "Star Wars R2-D2 projector clock with sound", subtitle: "Discontinued",
    description: "Marked 'Utgått' (discontinued) on Arngren.", categoryId: "toys-hobbies", productType: "Collectibles", priceMinor: kr(299), availability: "discontinued",
    specifications: { "Theme": "Star Wars R2-D2" }, tags: ["star wars"], sourceUrl: "http://www.arngren.net/r2d2-ur.html", image: img("r2d2-ur.thumb_3775_image1_STAR3_low-81x83.jpg"),
  }),
  make({
    id: "toy-pleo", slug: "pleo-robot-dinosaur", name: "Pleo robotic dinosaur", subtitle: "Discontinued",
    description: "Marked 'Utgått' (discontinued) on Arngren.", categoryId: "toys-hobbies", productType: "Robots", priceMinor: kr(2998), availability: "discontinued",
    specifications: { "Sensors": "Many" }, tags: ["robot"], sourceUrl: "http://www.arngren.net/pleo.html", image: img("pleo.0070887621276_AV1_500X500-110x110.jpg"),
  }),

  // ---- Tools & workshop ----
  make({
    id: "tl-ecu", slug: "car-distributors-control-units", name: "Distributors and control units for cars",
    description: "Ignition distributors and engine control units, from NOK 2,999 / 2,998.", categoryId: "tools-workshop", productType: "Car parts", priceMinor: kr(2998), priceFrom: true,
    specifications: { "Type": "Distributors and ECUs" }, tags: ["car parts"], sourceUrl: "http://www.arngren.net/fordelere.html", image: img("FORDELERE.bildefordeler-216x277-83x90.jpg"),
  }),
  make({
    id: "tl-sealant", slug: "car-paint-sealant-cleaner", name: "Car paint sealant with cleaner",
    description: "High-quality paint sealant with cleaning agent, from NOK 599–699.", categoryId: "tools-workshop", productType: "Car care", priceMinor: kr(599), priceFrom: true,
    specifications: { "Type": "Paint sealant and cleaner" }, tags: ["car care"], sourceUrl: "http://www.arngren.net/bilpleie.html", image: img("ALF.stor-87x95.jpg", "www.arngren.net"),
  }),
  make({
    id: "tl-led", slug: "rechargeable-led-torch-cree", name: "Rechargeable LED torch (Cree), with 12 V car charger",
    description: "Advertised as the world's most powerful rechargeable LED torch.", categoryId: "tools-workshop", productType: "Lighting", priceMinor: kr(2998), priceFrom: true,
    specifications: { "LED": "Cree", "Charging": "Rechargeable, 12 V car charger" }, tags: ["torch"], sourceUrl: "https://arngren.net/cree-led.html", image: img("LYKT-cree.x60-2-480x299-134x82.jpg"),
  }),
  make({
    id: "tl-snowblower", slug: "snow-blower-13hp-tracked", name: "Snow blower 13 hp Snowpro, tracked",
    description: "13 hp petrol snow blower on tracks with a throw distance of 15 m.", categoryId: "tools-workshop", productType: "Garden machines", priceMinor: kr(13998), shippingOnRequest: true,
    specifications: { "Engine": "13 hp", "Throw distance": "15 m", "Drive": "Tracks" }, tags: ["snow"], sourceUrl: "http://gratis-annonse.no/belte-kr-annonse.html", image: img("sn_freser-stor-stor-Yj25ytdzK-184x176.jpg"),
  }),

  // ---- Outdoor & leisure ----
  make({
    id: "out-scope", slug: "zoom-binoculars-telescope-20-125x", name: "Zoom binoculars / telescope 20–125x, 2×80 mm",
    description: "Large zoom binoculars with two 80 mm lenses. Other pages list a 20–144x model and prices from NOK 1,998 to 2,998.", categoryId: "outdoor-leisure", productType: "Optics", priceMinor: kr(2998),
    specifications: { "Zoom": "20–125x", "Aperture": "2 × 80 mm" }, tags: ["telescope"], sourceUrl: "https://arngren.net/teleskop.html", image: img("kikkert-222652_ts-187x163.jpg"),
  }),
  make({
    id: "out-solar", featured: true, slug: "solar-panel-packages", name: "Solar panel packages", description: "Complete solar packages, e.g. a 200 W standard package, from NOK 6,998.",
    categoryId: "outdoor-leisure", productType: "Solar", priceMinor: kr(6998), priceFrom: true,
    specifications: { "Example": "Standard 200 W package" }, tags: ["solar"], sourceUrl: "https://arngren.net/solceller.html", image: img("solcellepakke-1-79933_Solcellepakke__Standard_200W_1-163x125.jpg"),
  }),
  make({
    id: "out-snowpetrol", slug: "petrol-snowmobile-snowmax-200", itemNo: "8996", name: "Petrol snowmobile SnowMax 200, 4-stroke",
    description: "Large children's/youth snowmobile big enough for adults. Electric and pull start, heated grips, 60 km/h, 170 kg total load.", categoryId: "outdoor-leisure", productType: "Snowmobiles", priceMinor: kr(19998), compareAtPriceMinor: kr(24998), shippingOnRequest: true,
    specifications: { "Engine": "GY6 200 cc, 7.6 kW", "Top speed": "60 km/h", "Fuel use": "5.5 L/100 km", "Weight": "168 kg", "Max load": "170 kg", "Colours": "Blue (8996), black (8996S)" },
    tags: ["snowmobile"], sourceUrl: SRC.kids,
  }),
  make({
    id: "out-snowel", slug: "kids-electric-snowmobile", itemNo: "3219", name: "Electric snowmobile for children & youth",
    description: "36 V / 350 W electric snowmobile with disc brake and lithium battery. Comes with extra front wheel for summer use. Speed locked to 6–7 km/h (about 20 km/h unlocked).", categoryId: "outdoor-leisure", productType: "Snowmobiles", priceMinor: kr(7998), shippingOnRequest: true,
    specifications: { "Motor": "36 V / 350 W", "Weight": "40 kg", "Size": "152 × 50 × 62 cm" }, tags: ["snowmobile"], sourceUrl: SRC.kids, image: img("el-sn_scooter-1-261x211.jpg"),
  }),

  // ---- Toys & hobbies ----
  make({
    id: "toy-001", slug: "torro-rc-tiger-tank", name: "Torro RC Tiger tank, 1:16",
    description: "Radio-controlled Tiger tank with metal parts, sound and smoke. Adult hobby product.", categoryId: "toys-hobbies", productType: "RC models", priceMinor: kr(3299), ageRange: "12+",
    specifications: { "Scale": "1:16", "Control": "2.4 GHz", "Features": "Sound, smoke, rotating turret" }, tags: ["rc", "tank"], sourceUrl: "https://arngren.net/RC.html",
  }),
  make({
    id: "toy-002", slug: "roboraptor-robot", name: "Roboraptor", description: "80 cm robotic dinosaur.", categoryId: "toys-hobbies", productType: "Robots", priceMinor: kr(499),
    specifications: { "Length": "80 cm" }, tags: ["robot"], sourceUrl: "http://www.arngren.net/roboraptor.html", image: img("Roboraptor.0.1425.sz.102575.00-87x50.jpg"),
  }),
  make({
    id: "toy-robosapien", slug: "robosapien-x", name: "Robosapien X", description: "Humanoid hobby robot.", categoryId: "toys-hobbies", productType: "Robots", priceMinor: kr(899),
    specifications: { "Type": "Humanoid robot" }, tags: ["robot"], sourceUrl: "http://www.arngren.net/robosapien-x.html", image: img("robosapien-x-14-116x112.jpg"),
  }),
  make({
    id: "toy-mip", featured: true, slug: "self-balancing-robot-mip", name: "Self-balancing robot (MiP)", description: "Autonomous self-balancing robot.", categoryId: "toys-hobbies", productType: "Robots", priceMinor: kr(999),
    specifications: { "Type": "Self-balancing robot" }, tags: ["robot"], sourceUrl: "http://www.arngren.net/robot-mip.html", image: img("robot-mip-99-97x97.jpg"),
  }),
  make({
    id: "toy-arm", slug: "robot-arm-kit", name: "Robot arm kit", description: "Build-it-yourself arm that can be controlled by RC or PC.", categoryId: "toys-hobbies", productType: "Robots", priceMinor: kr(498),
    specifications: { "Control": "RC or PC" }, tags: ["robot", "kit"], sourceUrl: "http://www.arngren.net/robotarm.html", image: img("ROBOT-ARM.thumb_3940_image1_robot_arm-162x154.jpg"),
  }),
  make({
    id: "toy-willy", slug: "willy-comics", name: "Willy på eventyr: 8 classic comics (44 pages)", description: "Eight classic comic stories in colour, in Norwegian.", categoryId: "toys-hobbies", productType: "Books", priceMinor: kr(129),
    specifications: { "Pages": "44", "Language": "Norwegian" }, tags: ["comics"], sourceUrl: "http://www.arngren.net/willy-paa-eventyr.html", image: img("willy-lite-6-171x113.jpg"),
  }),

  // ---- Home & garden ----
  make({
    id: "home-mower", slug: "petrol-lawn-mower-6-7hp", name: "Petrol lawn mower 6.7 hp", description: "Self-contained petrol mower, 6.7 hp.", categoryId: "home-garden", productType: "Garden machines", priceMinor: kr(3998), shippingOnRequest: true,
    specifications: { "Engine": "6.7 hp" }, tags: ["mower"], sourceUrl: "http://www.arngren.net/gressklipper.html", image: img("gressklipper13-161x126.jpg"),
  }),
  make({
    id: "home-tiles", slug: "picture-tiles", name: "Picture tiles for bath and kitchen", description: "Mural-style picture tiles, from NOK 580.", categoryId: "home-garden", productType: "Decor", priceMinor: kr(580), priceFrom: true,
    specifications: { "Use": "Bath, kitchen" }, tags: ["tiles"], sourceUrl: "http://www.arngren.net/bildefliser.html", image: img("picture-tiles.beach_picture_tile_mural_B009-130x99.jpg", "www.arngren.net"),
  }),

  // ---- Special finds ----
  make({
    id: "sf-egg", slug: "ecosphere-closed-aquarium", name: "Ecosphere closed aquarium", description: "Sealed glass ecosystem.", categoryId: "special-finds", productType: "Curiosities", priceMinor: kr(998),
    specifications: { "Type": "Closed ecosystem" }, tags: ["aquarium"], sourceUrl: "http://www.arngren.net/egg.html", image: img("Egg-Akvarie.004533-94x103.jpg"),
  }),
  make({
    id: "sf-vane", slug: "weather-vane-plane-solar", name: "Weather-vane plane, 60 cm, with light and solar cells", description: "Decorative weather vane in the shape of a plane.", categoryId: "special-finds", productType: "Curiosities", priceMinor: kr(998), newArrival: true,
    specifications: { "Size": "60 cm", "Extras": "Light, solar cells" }, tags: ["decor"], sourceUrl: "http://www.arngren.net/verhane.html", image: img("verhane.54_-1434591901_hoved-172x165.jpg"),
  }),
  make({
    id: "sf-rocket", slug: "rocket-plane-600m", name: "Rocket plane, flies up to 600 m", description: "Model rocket plane, from NOK 499.", categoryId: "special-finds", productType: "Curiosities", priceMinor: kr(499), priceFrom: true,
    specifications: { "Altitude": "Up to 600 m" }, tags: ["rocket"], sourceUrl: "http://www.arngren.net/rocket.html", image: img("Rocket.Blackburd.lite.1942_1_th-96x104.jpg"),
  }),
  make({
    id: "sf-heli", slug: "build-your-own-2-seat-helicopter", name: "Build-your-own 2-seat helicopter", description: "Kit helicopter for builders.", categoryId: "special-finds", productType: "Curiosities", priceMinor: kr(398000), shippingOnRequest: true,
    specifications: { "Seats": "2", "Type": "Kit" }, tags: ["helicopter"], sourceUrl: "http://www.arngren.net/helikopter-2.html", image: img("Helikopter-2-seter-LITE.t162Fsuperstition_mtn-84x63.jpg"),
  }),
];
