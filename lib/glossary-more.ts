import { ARTICLES, type Article } from "./journal";
import { GLOSSARY, type GlossaryTerm } from "./glossary";

/** What the term means for someone choosing or using equipment. One or two short paragraphs each. */
export const IN_PRACTICE: Record<string, string[]> = {
  "ahi-apnea-hypopnea-index": [
    "You will see AHI in two places: on the sleep study that led to your diagnosis, and every morning in your machine's app. The first tells you how severe the apnea is without treatment. The second, called residual AHI, tells you how well treatment is working. Many clinicians look for a treated AHI under 5.",
  ],
  "pulse-dose": [
    "Setting 2 on one portable is not the same amount of oxygen as setting 2 on another, because each maker decides how much gas its settings deliver. If you switch models, ask your clinician to check your saturation at rest and while walking on the new device.",
    "Pulse dose also depends on the machine sensing your breath. People who breathe shallowly or through the mouth during sleep may need continuous flow at night.",
  ],
  "continuous-flow": [
    "Most portables are pulse dose only. If your prescription says continuous flow, look for a portable that lists an LPM range, and expect it to weigh more: continuous flow uses oxygen during your exhale as well, so the machine and its battery have to be larger.",
  ],
  "lpm-liters-per-minute": [
    "Choose a home concentrator with some headroom over your prescribed flow. A 5-liter unit covers most home prescriptions, and a 10-liter unit is for higher needs. Some machines deliver slightly lower purity at their top flow, so check the specification at the setting you will use.",
    "Never raise or lower your flow on your own. Too much oxygen can be harmful for some people with COPD.",
  ],
  cmh2o: [
    "Your prescription should state a number or a range in cmH₂O. A fixed CPAP needs one number, an auto-adjusting machine needs a minimum and a maximum, and a bilevel machine needs an inhale and an exhale pressure. Check that the machine you choose covers that range.",
  ],
  fev1: [
    "FEV1 is read next to FVC, the total amount of air you can blow out. A low ratio between the two points to narrowed airways, as in COPD or asthma. FEV1 does not decide on its own whether you need oxygen. That decision comes from your blood oxygen level.",
  ],
  "gold-stage-copd": [
    "Two people with the same GOLD grade can feel very different day to day, which is why clinicians also ask about breathlessness and past flare-ups. A higher grade does not automatically mean home oxygen. Oxygen is prescribed when blood oxygen stays low, at rest, with activity or during sleep.",
  ],
  "spo2-oxygen-saturation": [
    "For a steadier reading, warm your hands, remove nail polish, sit still and wait for the number to settle. Cold fingers, movement and poor circulation can all throw a reading off. Home oximeters can also read higher than the true value on darker skin, so tell your clinician if the number doesn't match how you feel.",
  ],
  "faa-approved-oxygen": [
    "Approval of the model is only the first step. Airlines can ask for advance notice, a medical form and enough charged batteries to cover the whole trip plus delays. Check your airline's page for portable oxygen concentrators as soon as you book.",
  ],
  "do-160": [
    "You won't need to read the standard yourself. What matters is that the maker states the model meets the FAA's acceptance criteria for use on board. Look for that statement on the device label or in the manual, and keep a copy with your travel papers.",
  ],
  "cpap-continuous-positive-airway-pressure": [
    "A CPAP setup has three parts: the machine, the hose and the mask. The mask usually decides how comfortable therapy feels, so give its fit as much attention as the machine. CPAP machines and masks are sold in the United States on prescription.",
  ],
  "bipap-vpap-bilevel": [
    "Bilevel machines come in different types. An S model follows your own breathing, and an ST model adds a backup breathing rate. They are not interchangeable, so match the exact mode on your prescription, not only the pressures.",
  ],
  "auto-titrating-cpap-apap": [
    "An APAP prescription gives a range, such as 6 to 12 cmH₂O, rather than one number. Many auto machines can also run in fixed mode, which helps if your prescription changes later. APAP is generally not used for central sleep apnea.",
  ],
  "central-sleep-apnea": [
    "Central apnea needs a sleep specialist to choose the therapy, because the right device depends on the cause. If you also have heart failure, ask specifically whether adaptive servo-ventilation is safe for you. It is contraindicated for some people with a weakened heart.",
  ],
  "obstructive-sleep-apnea": [
    "Common signs are loud snoring, pauses in breathing that someone else notices, morning headaches and daytime sleepiness. Snoring alone does not confirm it. A sleep study, at home or in a lab, does, and it also sets the numbers your equipment needs.",
  ],
  "oxygen-concentrator": [
    "A concentrator never needs refilling, but it does need power. Home units plug into the wall, and portables run on batteries you recharge. Keep a backup, such as a cylinder or charged spare batteries, for power cuts. Every concentrator is an oxygen source, so keep it away from flames and smoking.",
  ],
  "poc-portable-oxygen-concentrator": [
    "Compare portables on four things: the highest setting, whether they offer continuous flow, weight with the battery fitted, and battery life at your own setting. Makers often quote battery life at setting 1, and it gets shorter as the setting goes up.",
  ],
  "prescription-verification": [
    "To avoid delays, have the prescription show your name and date of birth, the device type, your flow rate or pressure, and the prescriber's signature and contact details. If one is missing, your clinician's office can usually send a corrected copy.",
  ],
  "cash-pay-self-pay": [
    "Self-pay suits people with a high deductible, a denied claim, or a need for a specific model that their plan won't supply. If your plan would cover the device in full, compare that first. Keep your itemized receipt in case you can use it with an HSA or FSA.",
  ],
  "refurbished-medical-device": [
    "Before you buy, ask for the hour count, what was replaced, which warranty applies and who honors it. For an oxygen concentrator, also ask for the measured oxygen purity. Compare the price with a new unit, because on some models the gap is small.",
  ],
  "nasal-cannula": [
    "Replace the cannula regularly, since tubing stiffens and prongs collect residue. Sore ears or nostrils usually respond to soft tubing and ear pads. Avoid petroleum jelly with oxygen: use a water-based moisturizer instead.",
  ],
  "full-face-mask-cpap": [
    "A full face mask has a longer seal than a nasal mask, so sizing matters more. Measure with the maker's guide, then adjust the straps while lying down with the machine running. Facial hair can break the seal, and some people with beards do better with nasal pillows.",
  ],
  "nasal-pillow-mask": [
    "Most pillow masks come with several cushion sizes in the box, so try each one. They work best for people who breathe through the nose all night. If your mouth falls open, or high pressure feels harsh at the nostrils, a nasal or full face mask may suit you better.",
  ],
  "humidifier-cpap": [
    "Use distilled water, empty the chamber each morning and let it dry. If water collects in the hose, lower the humidity or use a heated hose. If your nose or mouth is dry, raise the humidity one step at a time.",
  ],
  "residual-ahi": [
    "Look at the trend over a week or two rather than one night. If it stays raised, check the leak figure first, then share the data with your sleep clinician. Many machines also split the events into obstructive and central, which helps them choose the fix.",
  ],
  "ventilator-mechanical": [
    "Buyers usually start with the setting: intensive care, transport, neonatal or long-term care. From there, compare the patient range, gas supply, battery time, service contract and the price of circuits and filters. Ventilators are prescription devices and must be run by trained staff.",
  ],
  "adaptive-support-ventilation-asv": [
    "ASV is not safe for everyone. It is contraindicated for people with symptomatic heart failure and a left ventricular ejection fraction of 45% or less who have moderate to severe, mainly central sleep apnea. In the SERVE-HF trial, deaths were higher in that group with ASV. Your clinician should check your heart function before prescribing it.",
  ],
  "pulse-oximeter": [
    "An oximeter is a good way to spot a change from your usual numbers, not a way to diagnose yourself. Readings can be off with cold hands, nail polish, movement or darker skin. Ask your clinician which number should prompt a call.",
  ],
  hypoxemia: [
    "Hypoxemia is a finding, not a diagnosis. Causes include COPD, pneumonia, sleep apnea, heart disease and high altitude. Get urgent help for new or severe breathlessness, blue or gray lips, confusion or chest pain, whatever the oximeter says.",
  ],
  "ambulatory-oxygen": [
    "Clinicians often use a walk test to see how far your saturation drops with activity and which setting corrects it. If you plan to buy a portable, ask whether the test can be done on the model you have in mind.",
  ],
  "cannula-tubing-length": [
    "Long tubing is a trip hazard and can lower the flow that reaches you, so use the shortest length that works and check your concentrator's manual for its maximum. A swivel connector helps prevent kinks. Portables need to sense your breath, so most call for a short cannula.",
  ],
  "battery-capacity-wh": [
    "To work out watt-hours, multiply the battery's volts by its amp-hours. The figure is often printed on the label. Before you fly, check the rating of every battery you plan to bring, including double or extended ones, and carry spares in your cabin bag with the contacts covered.",
  ],
  "oxygen-purity-percentage": [
    "Most concentrators have a light or alarm that warns when purity falls. If it comes on, check the intake filter and make sure the unit has space around it, then switch to your backup and contact your supplier if it stays on.",
  ],
  "titration-study": [
    "Ask for a copy of the report. It lists the pressure that worked, the mask used and how you slept on your back and side. An auto-adjusting machine can sometimes replace a lab titration, but your clinician decides whether that is suitable.",
  ],
  "ramp-setting": [
    "Ramp helps if full pressure feels like too much when you are awake. If you feel short of air at the start, the ramp may be starting too low, so try a higher starting pressure or turn it off. Ramp changes comfort only, not your prescribed pressure.",
  ],
  "leak-rate": [
    "Each maker measures leak in its own way, so use the limit shown in your own app or manual. Start with the simple fixes: wash the cushion, refit the straps while lying down, and replace a worn cushion. Mouth leak may call for a different mask style.",
  ],
  "sieve-bed": [
    "Sieve beds wear out with use, and moisture shortens their life. Storing a portable unused for months can also harm them, so run it regularly as the manual suggests. On some portables you can swap the beds at home, while others go back for service. Check which one applies, and how long the beds are covered, before you buy.",
  ],
  "non-invasive-ventilation": [
    "Home NIV is prescribed for conditions that weaken breathing, such as neuromuscular disease or severe COPD with high carbon dioxide. These machines offer alarms, backup rates and modes that a sleep apnea BiPAP does not, so one cannot stand in for the other.",
  ],
  "tidal-volume": [
    "Clinicians calculate it from predicted body weight, which is based on height and sex, because lung size follows height rather than actual weight. When comparing ventilators, check the lowest tidal volume a model supports, since that decides whether it suits small children or newborns.",
  ],
};

const names = (g: GlossaryTerm) => {
  const m = g.term.match(/^(.+?)\s*\((.+)\)$/);
  return (m ? [m[1], m[2]] : [g.term]).flatMap((t) => t.split(" / ")).map((t) => t.trim()).filter((t) => t.length > 2);
};
const pattern = (words: string[]) =>
  new RegExp(`\\b(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");

/** Other terms whose definitions mention this one, or that this one mentions. */
export function relatedTerms(g: GlossaryTerm, count = 5): GlossaryTerm[] {
  const textOf = (x: GlossaryTerm) => [...x.definition, ...(IN_PRACTICE[x.slug] ?? [])].join(" ");
  return GLOSSARY.filter((x) => x !== g)
    .map((x) => ({ x, score: (textOf(g).match(pattern(names(x)))?.length ?? 0) + (textOf(x).match(pattern(names(g)))?.length ?? 0) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((r) => r.x);
}

/** Journal articles that really discuss the term: it is in the headline, or comes up at least three times. */
export function articlesAbout(g: GlossaryTerm, count = 4): Article[] {
  const re = pattern(names(g));
  const hits = (t: string) => t.match(re)?.length ?? 0;
  return ARTICLES.map((a) => ({ a, score: hits(a.title) * 5 + hits(a.dek) * 2 + hits(a.body.join(" ")) }))
    .filter((r) => r.score >= 3)
    .sort((x, y) => y.score - x.score)
    .slice(0, count)
    .map((r) => r.a);
}
