import { PRODUCTS, formatPrice, productHref, weightPerBatteryHour, type Category, type Product } from "./products";

// Prices and figures on the hub and category pages. Everything here is read
// from the catalog, so a price change updates every page that quotes it.
const inCategory = (...cats: Category[]) => PRODUCTS.filter((p) => cats.includes(p.category));
const isNew = (p: Product) => p.badge !== "Refurbished" && p.badge !== "Discontinued";
const spec = (p: Product, label: string) => p.specs?.find(([l]) => l === label)?.[1];
const maxFlow = (p: Product) => Number((spec(p, "Flow Rate") ?? "").match(/-(\d+(?:\.\d+)?)/)?.[1] ?? 0);
const weekly = (p: Product) => p.slug.endsWith("-weekly-rental");

export function priceRange(products: Product[]): string {
  const prices = products.map((p) => p.price).filter((n): n is number => n !== null);
  const [low, high] = [Math.min(...prices), Math.max(...prices)];
  return low === high ? formatPrice(low) : `${formatPrice(low)} to ${formatPrice(high)}`;
}
const lowest = (products: Product[]) => formatPrice(Math.min(...products.flatMap((p) => (p.price === null ? [] : [p.price]))));

export type BuyingRow = { type: string; use: string; href: string; price: string; models: { name: string; href: string }[] };
const row = (type: string, use: string, href: string, products: Product[], unit = ""): BuyingRow => ({
  type,
  use,
  href,
  price: `${priceRange(products)}${unit}`,
  models: products.filter((p) => p.price !== null).slice(0, 4).map((p) => ({ name: p.name.replace(" - Weekly Rental", ""), href: productHref(p) })),
});

const portable = inCategory("oxygen-portable");
const pulse = portable.filter((p) => isNew(p) && !spec(p, "Continuous Flow"));
const continuous = portable.filter((p) => isNew(p) && spec(p, "Continuous Flow"));
const home = inCategory("oxygen-stationary");
const home5 = home.filter((p) => isNew(p) && maxFlow(p) <= 5);
const home10 = home.filter((p) => isNew(p) && maxFlow(p) > 5);
const refurbished = [...portable, ...home].filter((p) => p.badge === "Refurbished");
const oxygenRentals = inCategory("oxygen-rental").filter(weekly);
const cpap = inCategory("sleep-cpap");
const travel = inCategory("sleep-travel");
const ventilatorLike = (p: Product) => /astral|stellar/.test(p.slug);
const bipap = inCategory("sleep-bipap").filter((p) => !ventilatorLike(p) && !p.slug.endsWith("-asv"));
const masks = inCategory("sleep-mask");
const sleepRentals = inCategory("cpap-rental").filter(weekly);

const byWeight = pulse
  .map((p) => ({ p, w: weightPerBatteryHour(p) }))
  .filter((x): x is { p: Product; w: NonNullable<typeof x.w> } => x.w !== null);
const lightest = [...byWeight].sort((a, b) => a.w.weightLbs - b.w.weightLbs)[0];
const longest = [...byWeight].sort((a, b) => b.w.maxHours - a.w.maxHours)[0];

export const OXYGEN_ROWS: BuyingRow[] = [
  row("Portable, pulse dose", "Errands, travel and daily life away from home", "/oxygen/portable", pulse),
  row("Portable, continuous flow", "A portable that can also give a steady stream", "/oxygen/continuous-flow-portable", continuous),
  row("Home, up to 5 liters a minute", "Day and night use at most prescribed flows", "/oxygen/stationary", home5),
  row("Home, up to 10 liters a minute", "Higher prescribed flows", "/oxygen/10-liter-concentrators", home10),
  row("Refurbished", "A lower price on a serviced unit", "/oxygen/refurbished", refurbished),
  row("Rental", "Trips, visitors and short recoveries", "/rentals/oxygen-concentrators", oxygenRentals, " a week"),
];

export const SLEEP_ROWS: BuyingRow[] = [
  row("CPAP and auto CPAP", "The usual first treatment for obstructive sleep apnea", "/sleep/cpap", cpap),
  row("Travel CPAP", "A small second machine for trips", "/sleep/travel-cpap", travel),
  row("BiPAP", "Separate pressures for breathing in and out", "/sleep/bipap-apap", bipap),
  row("Masks", "Full face, nasal and nasal pillow", "/sleep/accessories", masks),
  row("Rental", "Trips, trials and machine repairs", "/rentals/cpap-bipap", sleepRentals, " a week"),
];

type Faq = [question: string, answer: string];

const OXYGEN_RX: Faq = [
  "Can I buy an oxygen concentrator without a prescription?",
  "Not for medical use. Oxygen concentrators are prescription devices in the United States, even when you pay yourself. Upload your prescription at checkout or have your doctor's office confirm it with us.",
];
const SELF_PAY: Faq = [
  "Do you take insurance or Medicare?",
  "No. CIRRUS is self-pay only, so the price on the page is the price at checkout. Check your plan first if it would cover the equipment in full.",
];

export const PORTABLE_FAQS: Faq[] = [
  ["How much does a portable oxygen concentrator cost?", `New pulse-dose portables with a listed price cost ${priceRange(pulse)} in our catalog. Portables that also give continuous flow cost ${priceRange(continuous)}, and refurbished portables ${priceRange(portable.filter((p) => p.badge === "Refurbished"))}. Some models, including new Inogen units, are priced on request.`],
  ["What is the lightest portable oxygen concentrator?", `The lightest we carry is the ${lightest.p.name}, at ${spec(lightest.p, "Weight")}. Lighter units usually have fewer flow settings and a shorter battery life, so check that your prescribed setting is covered.`],
  ["Which portable oxygen concentrator has the longest battery life?", `The ${longest.p.name}, rated for ${spec(longest.p, "Battery Life")}. Battery life falls as the flow setting rises, so compare models at the setting you use.`],
  ["Can I take a portable oxygen concentrator on a plane?", "Yes, if the model is accepted under FAA rules. Look for the FAA travel-approved mark on the product page, tell your airline in advance, and bring enough charged batteries for the whole trip plus delays."],
  ["Can I sleep with a portable oxygen concentrator?", "Ask your doctor first. Most portables are pulse dose and release oxygen only when they sense a breath, which can be unreliable for some people during sleep. Your doctor may prescribe continuous flow at night."],
  OXYGEN_RX,
];

export const HOME_FAQS: Faq[] = [
  ["How much does a home oxygen concentrator cost?", `New home units that deliver up to 5 liters a minute cost ${priceRange(home5)} in our catalog. Units that go up to 10 liters cost ${priceRange(home10)}. Refurbished home units cost ${priceRange(home.filter((p) => p.badge === "Refurbished"))}.`],
  ["What size oxygen concentrator do I need?", "Match the machine to your prescribed flow in liters a minute, with some room above it. A 5-liter unit covers most home prescriptions. If yours is higher than 5 liters, look at the 10-liter models."],
  ["Can I run a home oxygen concentrator all day and night?", "Yes. Home units are built for long daily use. Give them space on all sides, clean the intake filter as the manual says, and keep a backup for power cuts."],
  ["What happens if the power goes out?", "A home concentrator stops when the power does. Keep a backup your doctor agrees with, such as a cylinder or a portable with charged batteries, and ask your electric company how to register medical equipment."],
  OXYGEN_RX,
  SELF_PAY,
];

export const OXYGEN_FAQS: Faq[] = [
  ["How much does an oxygen concentrator cost?", `In our catalog, home units cost ${priceRange([...home5, ...home10])} new, and pulse-dose portables cost ${priceRange(pulse)}. Refurbished units start at ${lowest(refurbished)}, and rentals at ${lowest(oxygenRentals)} a week.`],
  ["Should I get a portable or a home oxygen concentrator?", "Choose by where you need oxygen and how it is prescribed. A home unit gives continuous flow and suits long hours and sleep. A portable runs on batteries, and most give pulse dose only. Many people use both."],
  ["What is the difference between pulse dose and continuous flow?", "Pulse dose releases a burst of oxygen when you breathe in, which saves battery. Continuous flow is a steady stream measured in liters a minute. The settings are not equal, so follow the type on your prescription."],
  ["Is it better to rent or buy an oxygen concentrator?", "Renting suits a trip, a visitor or a short recovery. Our monthly rate is often little more than the weekly one. If you will need oxygen for several months, compare the total rent with the purchase price."],
  OXYGEN_RX,
  SELF_PAY,
];

const SLEEP_RX: Faq = [
  "Can I buy a CPAP machine without a prescription?",
  "No. CPAP and BiPAP machines need a prescription in the United States, even when you pay yourself. Upload yours at checkout or have your doctor's office confirm it with us.",
];

export const CPAP_FAQS: Faq[] = [
  ["How much does a CPAP machine cost without insurance?", `CPAP machines in our catalog cost ${priceRange(cpap)}, and travel models ${priceRange(travel)}. Budget for a mask too: ours cost ${priceRange(masks)}.`],
  ["What is the difference between CPAP and auto CPAP (APAP)?", "A standard CPAP holds one pressure all night. An auto CPAP moves within a range your doctor sets, raising the pressure when your airway narrows and easing off when it opens."],
  ["Does a CPAP machine come with a mask?", "Masks are sold separately here, so you can pick the style that fits you: full face, nasal or nasal pillow. Most masks fit most machines. The ResMed AirMini is an exception and needs compatible masks and connectors."],
  ["Can I take a CPAP machine on a plane?", "Yes. Carry it on rather than checking it. Airlines set their own rules for using one in flight, so ask yours before you travel."],
  SLEEP_RX,
  SELF_PAY,
];

export const BIPAP_FAQS: Faq[] = [
  ["How much does a BiPAP machine cost?", `BiPAP machines in our catalog cost ${priceRange(bipap)}. Adaptive servo-ventilation and home ventilators cost more.`],
  ["What is the difference between CPAP and BiPAP?", "CPAP gives one pressure. BiPAP gives a higher pressure as you breathe in and a lower one as you breathe out, which can feel easier at high pressures and supports breathing in some lung and nerve conditions."],
  ["What do S, ST and ASV mean?", "S follows your own breaths. ST adds a backup rate if you don't breathe in time. ASV adjusts support breath by breath and is not safe for some people with heart failure. Match the mode on your prescription exactly."],
  ["Can I switch from CPAP to BiPAP myself?", "No. BiPAP needs its own prescription with separate inhale and exhale pressures. Ask your sleep clinician if CPAP feels hard to tolerate."],
  SLEEP_RX,
  SELF_PAY,
];

export const SLEEP_FAQS: Faq[] = [
  ["How much do CPAP and BiPAP machines cost?", `Without insurance, CPAP machines here cost ${priceRange(cpap)} and BiPAP machines ${priceRange(bipap)}. Rentals start at ${lowest(sleepRentals)} a week.`],
  ["Do I need a CPAP or a BiPAP?", "Your prescription decides. CPAP is the usual first treatment for obstructive sleep apnea. BiPAP is prescribed when CPAP is not enough or is hard to tolerate, or for some other breathing conditions."],
  ["Which CPAP mask should I choose?", "If you breathe through your nose, a nasal or nasal pillow mask is smaller and lighter. If you breathe through your mouth, a full face mask is the usual choice. Fit matters more than brand."],
  ["How often should I replace CPAP supplies?", "Follow the maker's schedule. Cushions and filters wear out first, then tubing and headgear. Replace any part sooner if it leaks, cracks or stays discolored after washing."],
  SLEEP_RX,
  SELF_PAY,
];
