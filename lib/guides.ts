import { getProduct, type Category } from "./products";

export type GuideProductRef = { category: Category; slug: string; note: string };

export type Guide = {
  slug: string;
  title: string;
  /** For the browser tab and search results, when it should differ from the title. */
  seoTitle?: string;
  description?: string;
  dek: string;
  intro: string[];
  products: GuideProductRef[];
  /** Comparison table. Values come from each product's own specs in the catalog. */
  table?: { heading: string; category: Category; slugs: string[]; columns: [label: string, spec: string][] };
  faqs?: [question: string, answer: string][];
  closing: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "best-portable-oxygen-concentrator-for-air-travel",
    title: "Best Portable Oxygen Concentrator for Air Travel",
    dek: "Start with an FAA-approved model. Then battery life and weight decide it.",
    intro: [
      "Each pick below is marked FAA-approved in our catalog. After that, what matters for a long travel day is battery runtime relative to weight, since airlines require the device (and its documentation) with you, not checked.",
    ],
    products: [
      { category: "oxygen-portable", slug: "caire-freestyle-comfort", note: "Up to 16 hours on battery, the longest of any portable in our catalog — the strongest pick for long-haul or multi-leg travel days." },
      { category: "oxygen-portable", slug: "inogen-rove-6", note: "A well-established, widely prescribed choice for ambulatory travel use, with broad airline familiarity." },
      { category: "oxygen-portable", slug: "inogen-rove-4", note: "A very light option, at 2.9 lbs, if your prescription fits within its 4 pulse settings and you're prioritizing carry weight over maximum runtime." },
    ],
    closing: "Confirm your specific prescription's pulse-dose setting fits the unit you're considering before booking travel, and call your airline 48 hours ahead regardless of which unit you choose.",
  },
  {
    slug: "best-lightweight-portable-oxygen-concentrator-daily-carry",
    title: "Best Lightweight Portable Oxygen Concentrators for Daily Carry",
    seoTitle: "Lightest Portable Oxygen Concentrators, Ranked by Weight",
    description: "The lightest portable oxygen concentrators weigh 2.8 to 2.9 pounds. Compare 10 models by weight, flow settings, battery life and price.",
    dek: "The lightest portable oxygen concentrator we carry is the OxyGo FIT, at 2.8 pounds with its battery. The Inogen Rove 4 and OxyGo FIT+ are next, at 2.9 pounds.",
    intro: [
      "If a concentrator goes with you most of the day, every pound counts. But the lightest models also have the fewest flow settings, so start with your prescription and then choose the lightest unit that covers it.",
      "Every model here delivers pulse dose oxygen, a puff each time you breathe in. If your prescription calls for continuous flow, none of these will do, and you need a larger portable.",
    ],
    products: [
      { category: "oxygen-portable", slug: "oxygo-fit", note: "The lightest we carry, at 2.8 lbs. It has 3 pulse settings, so it suits lower prescriptions." },
      { category: "oxygen-portable", slug: "inogen-rove-4", note: "2.9 lbs with 4 pulse settings, and up to 5.75 hours at setting 1 on the extended battery." },
      { category: "oxygen-portable", slug: "oxygo-fit-plus", note: "2.9 lbs with 4 pulse settings. The double battery brings it to 3.4 lbs." },
      { category: "oxygen-portable", slug: "oxygo-next", note: "4.7 lbs with 6 pulse settings, for prescriptions the smaller units can't cover." },
      { category: "oxygen-portable", slug: "caire-freestyle-comfort", note: "5 lbs, with 8 to 16 hours of battery. The pick when time away from an outlet matters more than the last two pounds." },
    ],
    table: {
      heading: "Portable concentrators compared, lightest first",
      category: "oxygen-portable",
      slugs: ["oxygo-fit", "inogen-rove-4", "oxygo-fit-plus", "oxygo-next", "inogen-rove-6", "oxygo-next-ng", "drive-devilbiss-igo2", "caire-freestyle-comfort", "gce-zen-o-lite", "resmed-mobi"],
      columns: [["Weight", "Weight"], ["Settings", "Flow Settings"], ["Battery", "Battery Life"]],
    },
    faqs: [
      ["What is the lightest portable oxygen concentrator?", "In our catalog it is the OxyGo FIT, at 2.8 pounds with its single battery. The Inogen Rove 4 and OxyGo FIT+ follow at 2.9 pounds."],
      ["Which portable oxygen concentrators weigh under 5 pounds?", "Seven that we carry: the OxyGo FIT (2.8 lbs), Inogen Rove 4 (2.9), OxyGo FIT+ (2.9), OxyGo NEXT (4.7), Inogen Rove 6 (4.8), OxyGo NEXT NG (4.8) and Drive DeVilbiss iGo2 (4.95)."],
      ["Do lighter concentrators give less oxygen?", "The lightest ones have fewer settings: 3 on the OxyGo FIT and 4 on the Rove 4 and FIT+, against 6 on the Rove 6. A setting number is not the same as liters per minute and varies between brands, so ask your prescriber which settings you need."],
      ["Is there a lightweight portable with continuous flow?", "Not in this weight class. The portables we carry that deliver up to 3 liters a minute of continuous flow weigh 16.7 pounds or more."],
    ],
    closing: "A pound or two sounds minor on paper, but you notice it after a full day of wear. Several of these can be rented first, which is the simplest way to find out.",
  },
  {
    slug: "best-cpap-mask-for-side-sleepers",
    title: "Best CPAP Mask for Side Sleepers",
    dek: "Most first-week mask leaks for side sleepers trace back to cushion shape against a pillow, not size.",
    intro: [
      "A mask that seals perfectly on your back can leak the moment you roll onto your side, because the cushion's contact angle against the pillow changes. Minimal-contact nasal pillow designs generally handle this better than full-face masks.",
    ],
    products: [
      { category: "sleep-mask", slug: "resmed-airfit-p10", note: "Minimal-contact nasal pillow with QuietAir venting — a common starting point for side sleepers." },
      { category: "sleep-mask", slug: "f-p-brevida", note: "AirPillow seal technology designed to move with position changes through the night, at a lower price point." },
      { category: "sleep-mask", slug: "resmed-airfit-p30i", note: "Top-of-head tube routing keeps the hose out of the way when lying on your side." },
    ],
    closing: "Talk sizing through with your concierge specialist before you order — all sales are final, so getting the cushion shape right up front matters more than it would with a retailer that accepts exchanges.",
  },
  {
    slug: "best-travel-cpap-for-frequent-flyers",
    title: "Best Travel CPAP for Frequent Flyers",
    dek: "Two real options exist in this category, and they solve genuinely different travel problems.",
    intro: [
      "Travel CPAP machines trade some features of a full-size unit for size and weight. Between our two options, the choice mostly comes down to whether minimum size or power independence matters more for how you travel.",
    ],
    products: [
      { category: "sleep-travel", slug: "resmed-airmini", note: "The smallest full-featured CPAP in our catalog, with the widest mask-compatibility ecosystem." },
      { category: "sleep-travel", slug: "transcend-365-auto", note: "Heated humidifier built in, with an optional battery (sold separately) for camping or off-grid stays." },
    ],
    closing: "See our full comparison of AirMini vs. Transcend 365 for the detailed tradeoffs.",
  },
  {
    slug: "best-bipap-for-complex-or-central-sleep-apnea",
    title: "Best BiPAP for Complex or Central Sleep Apnea",
    dek: "Standard CPAP is often insufficient for central or complex apnea — this is where adaptive servo-ventilation comes in.",
    intro: [
      "Central and complex sleep apnea involve the brain's breathing signal itself, not just airway obstruction — standard CPAP and even standard bilevel support can fall short. This category is squarely a physician-directed decision, not a consumer preference choice.",
    ],
    products: [
      { category: "sleep-bipap", slug: "resmed-aircurve-10-asv", note: "Adaptive servo-ventilation, continuously adjusting pressure support breath-by-breath — the standard device category for central and complex apnea." },
      { category: "sleep-bipap", slug: "resmed-aircurve-10-st", note: "A fixed bi-level option with spontaneous/timed backup for patients who need a scheduled backup rate rather than full ASV." },
    ],
    closing: "Any device in this category ships only after prescription verification confirms the specific indication with your prescribing physician.",
  },
  {
    slug: "best-stationary-oxygen-concentrator-for-home-use",
    title: "Best Stationary Oxygen Concentrator for Home Use",
    seoTitle: "Best Home Oxygen Concentrators Compared: 5L and 10L",
    description: "Compare 9 home oxygen concentrators by flow, weight, noise and price, from $649. See which suits 2, 5 or 10 liters a minute, and which run quietest.",
    dek: "For most prescriptions up to 5 liters a minute, start with the Philips EverFlo Q: 31 pounds, 40 dBA and $749. Above 5 liters you need a 10 liter unit.",
    intro: [
      "Your prescribed flow decides most of this. Home concentrators come in two main sizes: 5 liter units for low to moderate prescriptions, and 10 liter units for higher ones. Find your size first, then compare noise, weight and price within it.",
      "Noise matters more than people expect, because the machine often runs in the room where you sleep. Among the units here, ratings go from 40 to just under 58 decibels.",
    ],
    products: [
      { category: "oxygen-stationary", slug: "philips-everflo-q", note: "0.5 to 5 LPM at a quiet 40 dBA, and 31 lbs. It ties for our lowest price on a new 5 liter unit." },
      { category: "oxygen-stationary", slug: "caire-companion-5", note: "The same 0.5 to 5 LPM range as the EverFlo Q, with a 3-year warranty. Caire still makes it, while Philips has left most of this market in the US." },
      { category: "oxygen-stationary", slug: "invacare-platinum-10", note: "2 to 10 LPM, and the lower-priced of our two 10 liter units." },
      { category: "oxygen-stationary", slug: "caire-newlife-intensity-10", note: "2 to 10 LPM at 55 dBA, the other 10 liter choice." },
    ],
    table: {
      heading: "Home concentrators compared",
      category: "oxygen-stationary",
      slugs: ["philips-simplyflo", "philips-everflo-q", "philips-everflo", "drive-devilbiss-525ds", "invacare-perfecto2-v", "caire-companion-5", "inogen-voxi-5", "invacare-platinum-10", "caire-newlife-intensity-10"],
      columns: [["Flow", "Flow Rate"], ["Weight", "Weight"], ["Noise", "Noise Level"]],
    },
    faqs: [
      ["What size home oxygen concentrator do I need?", "It depends on the flow your doctor prescribed. A 5 liter unit covers prescriptions up to 5 liters a minute. Above that you need a 10 liter unit, which weighs more, sounds louder and uses more power."],
      ["Which home oxygen concentrator is the quietest?", "The Philips EverFlo Q and Invacare Perfecto2 V are both rated at 40 dBA, the lowest rating among the home units we carry that publish one. The 10 liter models run at about 55 to 58 dBA."],
      ["How much does a home oxygen concentrator cost?", "New ones in our catalog run from $649 for the Philips SimplyFlo, which goes up to 2 liters a minute, to $1,995 for the 10 liter Caire NewLife Intensity 10. Several 5 liter models are $749. Refurbished units start at $599."],
      ["Do I need a prescription for a home oxygen concentrator?", "Yes. Oxygen concentrators are prescription devices, new or refurbished. We verify your prescription before the unit ships."],
    ],
    closing: "See our Companion 5 vs. EverFlo Q and NewLife Intensity 10 vs. Platinum 10 comparisons for the detailed differences within each class.",
  },
  {
    slug: "best-budget-refurbished-oxygen-concentrator",
    title: "Best Budget Refurbished Oxygen Concentrators",
    seoTitle: "Best Refurbished Oxygen Concentrators on a Budget",
    description: "Compare refurbished home oxygen concentrators by price, flow rate, weight and noise, and see when a new machine is the better buy.",
    dek: "For home use at up to 5 liters a minute, the refurbished DeVilbiss 525DS and Philips EverFlo share our lowest price. For a portable, start with the refurbished iGo2.",
    intro: [
      "A refurbished concentrator has been inspected and functionally checked before resale. Match it to your prescription first: the liters per minute you need decide which machines will work, and price comes second.",
      "Check the price of a new unit too. New 5 liter home machines are sometimes close to a refurbished one, and a few refurbished models cost more than the cheapest new ones.",
    ],
    products: [
      { category: "oxygen-stationary", slug: "refurbished-devilbiss-525ds", note: "0.5 to 5 LPM at 36 lbs. Our lowest refurbished price on a home unit, shared with the EverFlo." },
      { category: "oxygen-stationary", slug: "refurbished-philips-everflo", note: "0.5 to 5 LPM and the lightest of our refurbished home units, at 31 lbs." },
      { category: "oxygen-stationary", slug: "refurbished-invacare-platinum-10", note: "2 to 10 LPM, for prescriptions above 5 liters a minute." },
      { category: "oxygen-portable", slug: "refurbished-drive-devilbiss-igo2", note: "The lowest-priced refurbished portable, at 4.95 lbs with 5 pulse settings." },
    ],
    table: {
      heading: "Refurbished home concentrators compared",
      category: "oxygen-stationary",
      slugs: ["refurbished-devilbiss-525ds", "refurbished-philips-everflo", "refurbished-invacare-perfecto2-v", "refurbished-caire-companion-5", "refurbished-invacare-platinum-10"],
      columns: [["Flow", "Flow Rate"], ["Weight", "Weight"], ["Noise", "Noise Level"], ["Warranty", "Warranty"]],
    },
    faqs: [
      ["Is it safe to buy a refurbished oxygen concentrator?", "It can be, if the seller has inspected the machine, checked its oxygen purity and will put the warranty in writing. Be careful with private sales, where you usually can't see service history or hours of use."],
      ["Do I need a prescription for a refurbished oxygen concentrator?", "Yes. The rule is the same as for a new one. We verify your prescription before the machine ships."],
      ["Is a refurbished concentrator always cheaper than a new one?", "It costs less than the same model new, but not always less than a different new model. Compare the refurbished price with our lowest-priced new home units before you decide."],
      ["Can I return a refurbished concentrator?", "No. All sales are final, new or refurbished, so ask your concierge specialist to check the model against your prescription first."],
    ],
    closing: "Refurbished stock changes as units come in. Ask your concierge specialist what is available now, and get the warranty length for that unit in writing.",
  },
  {
    slug: "best-minimal-contact-cpap-mask",
    title: "Best Minimal-Contact CPAP Masks",
    seoTitle: "Best Minimal-Contact CPAP Masks for Claustrophobia",
    description: "The least bulky CPAP masks if a full-face mask feels claustrophobic. Compare nasal pillow, nasal cradle and under-nose masks by style, size and price.",
    dek: "If a full-face mask feels claustrophobic, start with a nasal pillow mask. It seals at the nostrils and leaves the rest of your face clear.",
    intro: [
      "CPAP masks come in a few sizes of coverage. Nasal pillows touch the least, sealing right at the nostrils. A nasal cradle sits just under the nose. A standard full-face mask covers the nose and mouth.",
      "The smaller styles only work if you breathe through your nose while you sleep. If you breathe through your mouth, a full-face mask with an under-nose cushion, such as the AirFit F30, keeps the bridge of your nose clear.",
    ],
    products: [
      { category: "sleep-mask", slug: "resmed-airfit-p10", note: "QuietAir woven-mesh venting for quieter exhaust." },
      { category: "sleep-mask", slug: "f-p-brevida", note: "AirPillow seal, our lowest-priced nasal pillow option." },
      { category: "sleep-mask", slug: "resmed-airfit-p30i", note: "Nasal pillows with the hose at the top of your head, so nothing hangs in front of your face." },
      { category: "sleep-mask", slug: "resmed-airfit-n30i", note: "A nasal cradle style with top-of-head tube routing, for those who want a bit more nasal coverage than a pillow style." },
      { category: "sleep-mask", slug: "resmed-airfit-f30", note: "A full-face mask with an under-nose cushion, for people who breathe through their mouth." },
    ],
    table: {
      heading: "Low-profile masks compared",
      category: "sleep-mask",
      slugs: ["f-p-brevida", "resmed-airfit-p10", "resmed-airfit-p30i", "resmed-airfit-n30i", "philips-dreamwear-nasal", "resmed-airfit-n30", "resmed-airfit-f30"],
      columns: [["Style", "Type"], ["Hose", "Tube Connection"]],
    },
    faqs: [
      ["What is the least bulky type of CPAP mask?", "A nasal pillow mask. It seals at the nostrils, with no cushion over the bridge of the nose or the mouth. The ResMed AirFit P10 and Fisher & Paykel Brevida are two examples."],
      ["What CPAP mask is best for claustrophobia?", "Many people start with nasal pillows, because they leave the eyes, cheeks and mouth clear. A mask with the hose at the top of the head, such as the AirFit P30i, also keeps the tube out of view."],
      ["Can I use a minimal-contact mask if I breathe through my mouth?", "Nasal pillows and nasal cradles leave the mouth uncovered, so air can escape. A full-face mask with an under-nose cushion, such as the AirFit F30, is the lower-profile choice. Ask your sleep clinician if you aren't sure how you breathe at night."],
      ["Do I need a prescription to buy a CPAP mask?", "Not for the masks we sell. The CPAP machine itself does need one."],
    ],
    closing: "All sales are final, so it's worth talking sizing through with your concierge specialist before you order rather than reading specs alone.",
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

export function resolveGuideProducts(guide: Guide) {
  return guide.products
    .map((p) => ({ ...p, product: getProduct(p.category, p.slug) }))
    .filter((p) => p.product);
}
