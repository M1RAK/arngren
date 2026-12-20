/**
 * Copy taken from the design mockups. These are PLACEHOLDER claims
 * (delivery times, returns window, shipping prices). Confirm them with
 * Arngren before launch.
 */
export const shippingBadge = "Fast shipping";

export const trustItems = [
  { icon: "shield", title: "Secure checkout", text: "Your data is safe with us" },
  { icon: "truck", title: "Fast delivery in Norway", text: "1–4 business days" },
  { icon: "headset", title: "Customer support", text: "We’re here to help" },
] as const;

export const assurances = [
  { icon: "truck", title: "Free delivery", text: "1–4 business days" },
  { icon: "shield", title: "Secure payment", text: "Shop with confidence" },
  { icon: "return", title: "Easy returns", text: "Within 30 days" },
] as const;

export const deliveryMethods = [
  { id: "standard", name: "Standard delivery", detail: "1–4 business days", priceMinor: 0 },
  { id: "express", name: "Express delivery", detail: "1–2 business days", priceMinor: 9900 },
  { id: "pickup", name: "Pick up at store", detail: "Available in Oslo", priceMinor: 0 },
] as const;
