import { CATEGORY_META, PRODUCTS, RENTAL_PURCHASE_EQUIVALENT, formatPrice, type Product } from "@/lib/products";

/**
 * The selling line for each product: a short headline and one supporting
 * sentence. Every figure here must match the product's own `specs` in
 * products.ts. Describe the device, never a health outcome.
 */
const PITCHES: Record<string, [headline: string, line: string]> = {
  // Portable oxygen
  "inogen-rove-6": ["Powerful. Quiet. Ready to go.", "Six flow settings and up to 12.75 hours of battery, at a hushed 39 dBA."],
  "inogen-rove-4": ["2.9 pounds of pure freedom.", "Four flow settings, and up to 5.75 hours on the extended battery."],
  "caire-freestyle-comfort": ["Five pounds. All-day power.", "Up to 16 hours on battery, the longest of any portable we carry."],
  "oxygo-fit": ["Our lightest portable. 2.8 pounds.", "Three flow settings, and up to 5 hours on the double battery."],
  "oxygo-next": ["Six settings. Five-year confidence.", "Up to 13 hours on the double battery, and a 5-year concentrator warranty."],
  "oxygo-fit-plus": ["Astonishingly light at 2.9 pounds.", "Four flow settings, and up to 5.75 hours on the double battery."],
  "oxygo-next-ng": ["More settings. More hours. More go.", "Six flow settings, up to 12.75 hours on the double battery and a 5-year warranty."],
  "caire-eclipse-5": ["Continuous flow. On the move.", "Up to 3 LPM continuous and nine pulse settings in one powerful portable."],
  "drive-devilbiss-igo2": ["Power through your day.", "Five flow settings and 3.5 hours of battery at setting 2, in 4.95 pounds."],
  "o2-concepts-oxlife-independence": ["Two kinds of flow. One machine.", "Continuous flow up to 3 LPM, pulse settings up to 6 and a 5-year warranty."],
  "resmed-mobi": ["Built to keep up with you.", "8.6 hours on the internal battery. Add the external one and go for 13."],
  "gce-zen-o-lite": ["Beautifully quiet. Brilliantly fine-tuned.", "Just 37 dBA, with flow you can adjust in half steps."],
  "precision-medical-easypulse-5": ["Made in the USA. Priced to go.", "Five flow settings and up to 4.5 hours of battery, while final inventory lasts."],
  "philips-simplygo": ["Continuous and pulse, in 10 pounds.", "Up to 2 LPM continuous flow, available while final inventory lasts."],
  "philips-simplygo-mini": ["Slim, simple, five pounds.", "Up to 9 hours on the extended battery, while final inventory lasts."],
  "refurbished-inogen-g5": ["All the power. A smarter buy.", "Six flow settings and up to 13 hours of battery at 38 dBA."],

  // Home oxygen
  "caire-companion-5": ["Steady power. Night after night.", "Up to 5 LPM of continuous flow, backed for 3 years."],
  "drive-devilbiss-525ds": ["Hard-working. Easy to live with.", "Up to 5 LPM of continuous flow in 36 pounds, backed for 3 years."],
  "caire-newlife-intensity-10": ["Ten liters. Tremendous power.", "High-flow oxygen from 2 to 10 LPM, with a 3-year warranty."],
  "philips-everflo-q": ["Quiet strength for every room.", "Up to 5 LPM of continuous flow at 40 dBA, in 31 pounds."],
  "invacare-platinum-10": ["High flow. High performance.", "2 to 10 LPM of continuous flow for higher-flow prescriptions."],
  "invacare-perfecto2-v": ["Dependable flow. Impressive value.", "Up to 5 LPM of continuous flow at 40 dBA, backed for 3 years."],
  "philips-everflo": ["Quiet strength for every room.", "Up to 5 LPM of continuous flow, in 31 pounds."],
  "philips-simplyflo": ["Home oxygen, at just 8.5 pounds.", "The lightest home unit we carry, with worldwide 100-240 volt power."],
  "inogen-at-home-gs-100": ["Lighter on its feet. Lighter on power.", "18 pounds, 275 watts at most and a 3-year warranty."],
  "inogen-voxi-5": ["Made for home. Built for the long run.", "Up to 5 LPM of continuous flow, with sieve beds covered for 3 years or 8,000 hours."],

  // Rentals whose purchase line mentions a warranty
  "caire-home-concentrator-10l-weekly-rental": ["Ten liters. Tremendous power.", "High-flow oxygen up to 10 LPM, for as long as you need it."],
  "caire-home-concentrator-10l-monthly-rental": ["Ten liters. Tremendous power.", "High-flow oxygen up to 10 LPM, for as long as you need it."],

  // Tanks
  "m6-cylinder-regulator": ["2.3 pounds. Ready to roll.", "165 liters in lightweight aluminum, with the regulator included."],
  "m9-cylinder-conserving-regulator": ["More oxygen. Made to last.", "248 liters with a six-setting conserving regulator."],
  "m4-mini-tank-regulator-kit": ["Our smallest tank. Big peace of mind.", "An ultra-compact cylinder with its regulator kit."],
  "d-size-cylinder-cart": ["Roll with it.", "425 liters on a wheeled cart that comes in the box."],
  "e-size-cylinder-setup": ["Everything you need. Nothing to hunt for.", "A complete 679-liter setup with flow from 0.5 to 15 LPM."],
  "m-size-high-capacity-cylinder": ["3,455 liters of confidence.", "High-capacity steel, backed for 10 years."],
  "h-size-jumbo-cylinder": ["Our biggest tank. By far.", "6,910 liters in steel, backed for 10 years."],
  "cga-870-regulator-flow-meter": ["Precise flow. Built in brass.", "0 to 15 LPM on a standard CGA 870 yoke."],
  "conserving-regulator-pulse-dose": ["Make every tank go further.", "Up to three times the tank life, on a single AA battery."],
  "dual-tank-cart-de": ["Two tanks. One easy push.", "Carries two D or E cylinders on smooth 8-inch wheels."],
  "m6-m9-shoulder-bag": ["Hands free. Good to go.", "Tough 600D nylon with an adjustable strap, at half a pound."],
  "h-tank-stand-casters": ["Heavy tank. Effortless moves.", "Holds up to 200 pounds on 3-inch casters."],

  // Oxygen accessories
  "inogen-g5-16-cell-battery": ["Up to 13 more hours of anywhere.", "The big battery for the Inogen One G5 and Rove 6."],
  "inogen-g5-8-cell-battery": ["Pocket a spare. Go further.", "Up to 6.5 hours for the G5 and 6.25 for the Rove 6, in 1.19 pounds."],
  "inogen-g3-16-cell-battery": ["Double the cells. Go the distance.", "Up to 9 hours for the Inogen One G3."],
  "inogen-g3-8-cell-battery": ["A fresh start, whenever you need it.", "Up to 4.5 hours for the Inogen One G3."],
  "inogen-g4-8-cell-battery": ["Twice the cells. Twice the freedom.", "Up to 5 hours for the Inogen One G4 and 5.75 for the Rove 4."],
  "inogen-g4-4-cell-battery": ["Small battery. Always ready.", "Up to 2.7 hours for the Inogen One G4 and 3 for the Rove 4."],
  "universal-poc-carrying-case": ["Grab it and go.", "A carrying case that fits most portable concentrators."],

  // CPAP
  "resmed-airsense-11-autoset": ["Remarkably smart. Wonderfully simple.", "Pressure that adjusts automatically, with a built-in humidifier, cellular and Bluetooth."],
  "philips-dreamstation-2": ["Sets its own pace. To match yours.", "Pressure that adjusts automatically through the night."],
  "resmed-airsense-10-autoset": ["Automatic comfort. An easier price.", "Automatic pressure and a built-in humidifier in 2.75 pounds."],
  "resmed-airsense-10-autoset-for-her": ["Designed for her. Down to the algorithm.", "ResMed's AutoSet for Her algorithm, with a built-in humidifier."],
  "f-p-sleepstyle": ["Beautifully simple. Whisper quiet.", "28 dBA, an integrated humidifier and SensAwake, which senses when you wake."],
  "resmed-airsense-11-elite": ["Steady pressure. Advanced thinking.", "Fixed-pressure therapy with a built-in humidifier, cellular and Bluetooth."],
  "resmed-airsense-10-elite": ["Simple. Solid. Superb value.", "Fixed-pressure therapy with a built-in humidifier."],
  "bmc-resmart-gii": ["Big features. Our best CPAP price.", "Exhalation relief, a heated humidifier and a 3.5-inch color screen."],
  "drive-devilbiss-intellipap-2": ["Under two pounds. Three-year confidence.", "Automatic pressure and SmartFlex exhalation relief."],
  "luna-ii-auto-cpap": ["Everything built in. Even the comfort.", "Automatic pressure with an integrated heated humidifier."],
  "resmed-airmini": ["Unbelievably small. Seriously capable.", "0.66 pounds, the lightest CPAP we carry, with the full 4-20 pressure range."],
  "transcend-365-auto": ["Pack light. Humidifier included.", "A 1.7-pound travel CPAP with heated humidification built in and an optional battery."],
  "philips-dreamstation-go": ["Pack it. Forget it's there.", "Under two pounds, with altitude compensation to 7,500 feet."],

  // BiPAP
  "resmed-stellar-150": ["Advanced support, from ResMed.", "Your specialist confirms the exact configuration before it ships."],
  "resmed-astral-150": ["The top of our ResMed range.", "Your specialist confirms the exact configuration before it ships."],
  "resmed-astral-100": ["Powerful support that moves.", "About 8 hours of internal battery in 7.1 pounds."],
  "resmed-lumis-150-vpap-st": ["Six modes. One compact machine.", "CPAP, S, ST, T, PAC and iVAPS in 2.8 pounds, humidifier built in."],
  "resmed-lumis-100-vpap-s": ["Two pressures. Pure simplicity.", "Bilevel support in 2.8 pounds, with the humidifier built in."],
  "resmed-aircurve-10-vauto": ["Easy in. Easier out.", "Two pressures that adjust automatically, with built-in cellular."],
  "philips-dreamstation-bipap": ["Two pressures. Under three pounds.", "Bilevel support with an integrated humidifier."],
  "drive-devilbiss-intellipap-autobilevel": ["Smart bilevel. Our best BiPAP price.", "Fixed and auto modes, a heated humidifier and a 3-year warranty."],
  "resmed-aircurve-10-s": ["Quiet comfort at two pressures.", "27 dBA, with an integrated humidifier."],
  "resmed-aircurve-10-st": ["Bilevel support, with backup.", "A backup rate up to 50 breaths a minute, at a quiet 27 dBA."],
  "resmed-aircurve-10-asv": ["Advanced therapy that adapts.", "Adaptive servo-ventilation at a quiet 27 dBA."],

  // Masks
  "resmed-airfit-f30": ["Full face. Feels like less.", "The cushion sits under your nose, not over it."],
  "resmed-airfit-n30": ["So light. So little on your face.", "A nasal cradle that rests lightly under the nose."],
  "resmed-airfit-p10": ["Whisper quiet. Feather light.", "Just 21 dBA, with QuietAir venting."],
  "resmed-airtouch-f20": ["Memory foam. Now that's soft.", "An UltraSoft foam cushion in a full-face fit."],
  "resmed-airfit-f20": ["Full face. Finely fitted.", "InfinitySeal silicone in three cushion sizes."],
  "resmed-airfit-n20": ["Simple. Secure. Comfortable.", "A nasal fit with ResMed's InfinitySeal cushion."],
  "resmed-airfit-p30i": ["Hose up. Roll over. Rest easy.", "Nasal pillows with the tube at the top of your head."],
  "resmed-airfit-n30i": ["Freedom to move all night.", "A nasal cradle with the tube up and out of the way."],
  "resmed-airfit-f30i": ["Full face. Full freedom.", "The tube connects at the top of your head, not in front of you."],
  "resmed-airfit-f40": ["Full face, beautifully reduced.", "An ultra-compact design with an AdaptiSeal silicone cushion."],
  "resmed-airtouch-n20": ["Softness you notice. All night.", "UltraSoft memory foam in a nasal fit."],
  "philips-dreamwear-nasal": ["One frame. Three ways to wear it.", "Nasal, gel pillow and pillow cushion options, with the tube up top."],
  "philips-dreamwear-full-face": ["Open view. Full coverage.", "An under-nose cushion with the tube at the top of your head."],
  "f-p-vitera": ["Moves when you do.", "The RollFit XT cushion adjusts with you through the night."],
  "f-p-brevida": ["Ultra light. Our best mask price.", "Nasal pillows with a soft silicone AirPillow seal."],
  "soclean-3-sanitizer": ["Press start. Skip the scrubbing.", "An automated activated-oxygen cycle of about 75 minutes, for most CPAP and BiPAP gear."],
  "lumin-uv-sanitizer": ["Five minutes. No water. No chemicals.", "A quick UV-C light cycle, then you're done."],

  // Respiratory
  "drive-portable-suction": ["Strong suction. No outlet needed.", "Up to 550 mmHg and 1 hour of battery, in 6.3 pounds."],
  "philips-innospire-elegance": ["Minutes, and on with your day.", "Treatments in 5 to 7 minutes, the SideStream nebulizer in the box and a 5-year warranty."],
  "nonin-onyx-vantage-9590": ["Precision at your fingertip.", "±2% SpO2 accuracy and 6,000 spot checks on two AAA batteries."],
  "pari-vios-pro": ["Pro performance. Two nebulizers.", "A 1.6 bar compressor with two reusable LC Plus sets in the box."],
  "omron-nec801-compair": ["Tiny size. Terrific price.", "A 9.5-ounce compressor with a 3-year warranty."],
  "omron-microair-neu100": ["Near-silent. Handheld. Anywhere.", "4.2 ounces, under 23 dBA, and it works in any position."],
  "philips-innospire-go": ["Four minutes. Four ounces. Go.", "Up to 30 treatments on one charge."],
  "pari-trek-s": ["Take treatment on the road.", "0.8 pounds, powered by battery or your car."],
  "drive-neb-u-tyke-pediatric": ["A treatment kids can smile about.", "A friendly dog design with a pediatric mask and carry bag."],
  "nebulizer-kit-adult": ["Fresh kit. Ready to use.", "Adult mask, medication cup and 7 feet of tubing."],
  "nebulizer-kit-pediatric": ["Sized just for them.", "Pediatric mask, medication cup and 7 feet of tubing."],
  "nonin-go2-achieve-9570": ["Tough enough for everyday life.", "Drop-tested and IP33 rated, with 2,400 checks on one battery."],
  "masimo-mightysat": ["Your numbers. On your phone.", "Bluetooth to the Masimo app, and about 1,800 checks per set of batteries."],
  "masimo-mightysat-rx": ["Clinical insight in one clip.", "Adds respiration rate and pleth variability to SpO2 and pulse."],
  "wellue-o2ring": ["All night, on one finger.", "12 to 16 hours of battery, with a vibration alert."],
  "pulse-ox-protective-case": ["Small case. Smart move.", "Fits most fingertip pulse oximeters."],

  // Ventilators
  "hamilton-c6": ["The intelligent ICU ventilator.", "Adaptive Support Ventilation, neonate to adult, on a 17-inch touchscreen."],
  "hamilton-c3": ["High-end care. Compact frame.", "A 12.1-inch touchscreen, 72-hour trends and hot-swappable batteries."],
  "hamilton-c1": ["One ventilator. Every department.", "Adaptive Support Ventilation and about 4 hours of battery in 10.8 pounds."],
  "hamilton-t1": ["Built for the toughest transfers.", "A rugged turbine ventilator with about 8 hours on two batteries, in 14.3 pounds."],
  "hamilton-mr1": ["Made for the MRI suite.", "MR-conditional at 1.5T and 3.0T, with 8 hours or more on two batteries."],
  "hamilton-hf90": ["High flow. Nothing extra.", "Heated, humidified high-flow therapy from 2 to 80 liters a minute."],
  "draeger-evita-v800": ["Invasive to non-invasive. Seamlessly.", "An 18.5-inch touchscreen, and 30 minutes of internal battery for moves."],
  "draeger-evita-v600": ["Keep patients moving.", "Battery-powered mobilization and automated SmartCare weaning."],
  "draeger-savina-300": ["Independent by design.", "Turbine-driven, so it needs no compressed air."],
  "draeger-oxylog-3000-plus": ["ICU thinking. In transit.", "Optional mainstream capnography and about 7.5 hours of battery."],
  "draeger-babylog-vn800": ["Extraordinary care for the smallest patients.", "Neonatal ventilation with HFO and Volume Guarantee."],
  "draeger-oxylog-ve300": ["First on scene. Ready to work.", "Up to 9 hours of battery and a 4.3-inch color touchscreen."],
  "getinge-servo-u": ["Ventilation, personalized.", "NAVA technology for patients from 300 grams to 250 kilograms."],
  "getinge-servo-n": ["In sync with every tiny breath.", "NAVA for neonatal and pediatric patients."],
  "getinge-servo-air": ["ICU performance. No wall air.", "Turbine-driven, so it needs no compressed air."],
  "mindray-sv800": ["See everything. In full HD.", "A 15.6-inch 1080p display and nine modes, neonate to adult."],
  "mindray-sv600": ["Brilliant display. Brilliant value.", "A 15.6-inch 1080p touchscreen, backed for 3 years."],
  "mindray-sv300": ["Compact power for any ward.", "Turbine-driven, with up to 3 hours on one battery and a 3-year warranty."],
  "zoll-z-vent-731": ["Tested tough. Ready anywhere.", "Tested to MIL-STD-810F, with 10 hours of battery in 9.7 pounds."],
  "zoll-emv-plus": ["Military grade. Mission ready.", "10 hours of battery, and altitudes up to 25,000 feet."],
  "zoll-aev": ["Ready when the call comes.", "9.7 pounds with over 10 hours of battery, built for EMS and fire service."],
  "hamilton-g5": ["Modular. Masterful. Neonate to adult.", "A 15-inch Ventilation Cockpit touchscreen with ASV. Discontinued by Hamilton."],
  "hamilton-s1": ["Critical care, automated.", "INTELLiVENT-ASV on a mobile cart or in a rack. Discontinued by Hamilton."],
  "draeger-evita-infinity-v500": ["The full ICU, connected.", "LAN, USB and RS232 connectivity on a 17-inch touchscreen."],
  "draeger-babylog-vn500": ["Gentle precision for newborns.", "Automatic leak compensation, with Volume Guarantee as an option."],
  "mindray-sv70": ["Non-invasive. In perfect step.", "EasySync patient synchronization, a 15.6-inch touchscreen and 6 hours of battery."],
  "puritan-bennett-840": ["A trusted workhorse, while it lasts.", "Dual touchscreens and PAV+, available as final inventory."],
  "puritan-bennett-980": ["Neonate to adult. Final inventory.", "Manufacturer parts and service continue through 2034."],
  "puritan-bennett-560": ["Hospital. Transport. Home.", "One compact ventilator for adult and pediatric patients. Discontinued by Medtronic."],
  "philips-trilogy-evo": ["One ventilator that goes along.", "Invasive and non-invasive, with up to 15 hours of battery."],
};

export type Pitch = { headline: string; line: string; offer?: string };

function newModelOf(p: Product): string {
  if (p.slug === "refurbished-devilbiss-525ds") return "drive-devilbiss-525ds";
  return RENTAL_PURCHASE_EQUIVALENT[p.slug] ?? p.slug.replace(/^refurbished-/, "");
}

/** Savings and daily cost, worked out from the catalog's own prices. */
function offerFor(p: Product, original?: Product): string | undefined {
  if (p.price === null) return undefined;
  if (p.slug.endsWith("-monthly-rental")) return `About ${formatPrice(Math.round(p.price / 30))} a day over 30 days.`;
  if (p.badge === "Refurbished" && original?.price && original.price > p.price) {
    return `${formatPrice(original.price - p.price)} less than new.`;
  }
  if (p.compareAt && p.compareAt > p.price) return `Save ${formatPrice(p.compareAt - p.price)}.`;
  return undefined;
}

export function pitchFor(p: Product): Pitch | null {
  const baseSlug = newModelOf(p);
  const found = PITCHES[p.slug] ?? PITCHES[baseSlug];
  if (!found) return null;
  const original = PRODUCTS.find((q) => q.slug === baseSlug && q.slug !== p.slug);
  const [headline, line] = found;
  return { headline, line, offer: offerFor(p, original) };
}

const HIGHLIGHTS = [
  "Weight", "Battery Life", "Battery", "Run Time", "Flow Rate", "Continuous Flow", "Flow Settings", "Noise Level",
  "Capacity", "Pressure Range", "IPAP", "Treatment Time", "Cycle Time", "Accuracy", "Display", "Warranty",
];

/** Up to four headline figures from the spec table. Any condition in
 *  parentheses moves into the label, so the figure never loses its caveat. */
export function highlightsFor(p: Product): { value: string; label: string }[] {
  return HIGHLIGHTS.flatMap((key) => {
    const raw = p.specs?.find(([k]) => k === key)?.[1];
    if (!raw) return [];
    const note = raw.match(/\(([^)]*)\)$/)?.[1];
    const value = raw.replace(/\s*\([^)]*\)$/, "");
    if (value.length > 16 || !/\d/.test(value) || value.includes("(")) return [];
    return [{ value, label: note ? `${key}, ${note}` : key }];
  }).slice(0, 4);
}

/** Lowest listed price in a set of products, for "From $…" lines. */
export function priceFrom(products: Product[]): string | null {
  const prices = products.flatMap((p) => (p.price === null ? [] : [p.price]));
  return prices.length ? formatPrice(Math.min(...prices)) : null;
}

/** Products with no pitch of their own. Kept empty by the catalog check. */
export const missingPitches = () => PRODUCTS.filter((p) => !pitchFor(p)).map((p) => `${CATEGORY_META[p.category].base}/${p.slug}`);
