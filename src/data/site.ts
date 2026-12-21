/**
 * Business facts taken from arngren.net/kjop.html (checked 20 Dec 2026).
 * Verify each one with Arngren before launch.
 */
export const company = {
  name: "Arngren Sky Commuter AS",
  address: "Sondreveien 3K, 0378 Oslo, Norway",
  email: "frithjof@arngren.net",
  phone: "+47 22 14 91 66",
  mobile: "+47 92 06 08 73",
  orgNo: "965 175 113",
  phoneHours: "Mon–Fri 09–17",
} as const;

export const policies = {
  shippingDefaultMinor: 19900,
  delivery: "About 2–5 days from the day your payment arrives",
  warranty: "At least 1 year on all goods. Warranty is void if you repair the product yourself.",
  returns:
    "14 days return right from the day you receive the goods. Goods must look new and be returned in original condition. You pay return postage; shipping and special orders are not refunded. Ask for a return number first: parcels without one are not accepted.",
  takeBack: "Arngren takes back your old electrical products free of charge (member of RENAS).",
  ageNotice: "RC & hobby products are not toys and are not intended for children under 12 unless an adult is present.",
  stockNotice: "Some products may have been discontinued or changed in price. Arngren confirms price and availability when your order is processed.",
} as const;

/** Payment is by bank transfer or Vipps today. Keep account numbers in env, not in source. */
export const payment = {
  bankAccount: process.env.NEXT_PUBLIC_BANK_ACCOUNT ?? "",
  vippsNumber: process.env.NEXT_PUBLIC_VIPPS_NUMBER ?? "",
} as const;

export const shippingBadge = "Delivery in 2–5 days";

export const trustItems = [
  { icon: "shield", title: "1-year warranty", text: "On all goods we sell" },
  { icon: "truck", title: "Delivery in Norway", text: "About 2–5 days after payment" },
  { icon: "headset", title: "Real people", text: "Call Mon–Fri 09–17" },
] as const;

export const assurances = [
  { icon: "truck", title: "Delivery", text: "2–5 days after payment" },
  { icon: "shield", title: "1-year warranty", text: "On all goods" },
  { icon: "return", title: "14-day return right", text: "Original condition" },
] as const;
