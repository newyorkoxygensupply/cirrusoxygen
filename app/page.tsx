import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, formatPrice, productHref, getProduct, productsByBase, type Category, type Product } from "@/lib/products";
import { pitchFor } from "@/lib/pitch";
import { CITIES, isContinental } from "@/lib/cities";
import { ARTICLES } from "@/lib/journal";
import { SUPPORT_PHONE, SUPPORT_PHONE_HREF } from "@/lib/nav";
import { ShopAsk } from "@/components/ShopAsk";
import { OxygenMoleculeShowcase } from "@/components/OxygenMoleculeShowcase";
import { SieveLatticeShowcase } from "@/components/SieveLatticeShowcase";
import { PulseOxLightShowcase } from "@/components/PulseOxLightShowcase";
import { AltitudeCapsuleShowcase } from "@/components/AltitudeCapsuleShowcase";

const flagship = getProduct("oxygen-portable", "caire-freestyle-comfort")!;
const featuredVentilators = productsByBase("/ventilators").slice(0, 3);
const spotlightSlugs: [Category, string][] = [
  ["oxygen-portable", "inogen-rove-4"],
  ["oxygen-portable", "inogen-rove-6"],
  ["oxygen-stationary", "inogen-voxi-5"],
];
const spotlightProducts = spotlightSlugs
  .map(([category, slug]) => getProduct(category, slug))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));
const sampleCities = CITIES.slice(0, 10);

const NEXT_DAY_CITIES = CITIES.filter((c) => isContinental(c.state)).length;

// Derived from the live data files so the figures can never go stale.
const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
const NUMBERS: [number, string][] = [
  [PRODUCTS.length, "devices and accessories"],
  [BRANDS.length, "manufacturers"],
  [NEXT_DAY_CITIES, "US cities with next-business-day delivery"],
  [ARTICLES.length, "journal articles, sourced and cited"],
];

// The last entry repeats the first so the loop closes without a jump.
const DESTINATIONS = ["the window seat.", "the road trip.", "the front porch.", "the long weekend.", "every errand.", "the window seat."];

const TILES = [
  {
    title: "Oxygen",
    href: "/oxygen",
    tag: "Portables from 2.9 pounds. Home units up to 10 liters a minute.",
    theme: "dark",
    pop: "var(--pop-blue)",
    image: "/products/inogen-rove-6.png",
    alt: "Inogen Rove 6 portable oxygen concentrator",
    chips: [
      ["Portable", "/oxygen/portable"],
      ["Stationary", "/oxygen/stationary"],
      ["Tanks", "/oxygen/tanks"],
      ["Accessories", "/oxygen/accessories"],
      ["Complete guide", "/oxygen/guide"],
    ],
  },
  {
    title: "Sleep",
    href: "/sleep",
    tag: "Smart pressure that adjusts to you. Travel CPAP from 0.66 pounds.",
    theme: "lite",
    pop: "var(--pop-violet)",
    image: "/products/resmed-airsense-11-autoset.jpg",
    alt: "ResMed AirSense 11 AutoSet CPAP machine",
    chips: [
      ["CPAP", "/sleep/cpap"],
      ["BiPAP & VPAP", "/sleep/bipap-apap"],
      ["Masks & cleaners", "/sleep/accessories"],
      ["Complete guide", "/sleep/guide"],
    ],
  },
  {
    title: "Rentals",
    href: "/rentals",
    tag: "All the power, none of the commitment. By the week or month.",
    theme: "vivid",
    pop: "var(--pop-orange)",
    image: "/products/caire-freestyle-comfort.png",
    alt: "Caire FreeStyle Comfort portable oxygen concentrator",
    chips: [
      ["Oxygen & CPAP rentals", "/rentals"],
      ["See your price", "/rentals#book"],
    ],
  },
  {
    title: "Ventilators",
    href: "/ventilators",
    tag: "Extraordinary capability for ICU, transport and MRI teams.",
    theme: "dark",
    pop: "var(--pop-indigo)",
    image: "/products/hamilton-c1.png",
    alt: "Hamilton-C1 ventilator",
    chips: [
      ["All ventilators", "/ventilators"],
      ["Buyer's guide", "/ventilators/guide"],
      ["Nebulizers & oximeters", "/respiratory-accessories"],
    ],
  },
] as const;

const STEPS = [
  ["Choose.", "Find the one that fits your life. The price on the page is the price at checkout."],
  ["We verify.", "Upload your prescription, or have your physician’s office confirm it with us. It’s required by law, and we make it simple."],
  ["It ships.", "Out the door within 24 hours once your prescription clears. At yours the next business day. Discreet packaging, and a concierge line for three years."],
];

const SCIENCE = [
  {
    eyebrow: "What we actually deliver",
    title: "Two atoms. That’s the entire product.",
    body: "Every concentrator on this site does one job: pull ambient air through a molecular sieve and hand you back O₂ at 87–96% purity. No mystery. Just oxygen, made beautifully simple.",
    link: ["How oxygen concentrators work", "/journal/how-oxygen-concentrators-work-psa-sieve-beds"],
    visual: <OxygenMoleculeShowcase />,
  },
  {
    eyebrow: "What actually filters it",
    title: "A mineral with the right-sized holes.",
    body: "Zeolite is a crystal whose lattice adsorbs nitrogen under pressure while letting oxygen pass straight through. No chemical reaction, just physics, run in reverse every few seconds as the twin beds swap.",
    link: ["Sieve bed maintenance and lifespan", "/journal/oxygen-concentrator-maintenance-lifespan"],
    visual: <SieveLatticeShowcase />,
  },
  {
    eyebrow: "How progress gets measured",
    title: "Two colors of light, one number.",
    body: "A pulse oximeter shines red and infrared light through a fingertip and reads how much of each gets absorbed. The ratio, measured fresh with every heartbeat, becomes the SpO2 number on the display.",
    link: ["How pulse oximeters actually work", "/journal/pulse-oximeters-how-they-work-accuracy-limits"],
    visual: <PulseOxLightShowcase />,
  },
  {
    eyebrow: "What “FAA-approved” certifies",
    title: "Rated for a pressurized cabin, not sea level.",
    body: "Aircraft cabins are pressurized to roughly 6,000–8,000 feet of equivalent altitude, not ground level. An FAA-approved concentrator is certified to keep delivering rated output at that altitude.",
    link: ["Air travel oxygen requirements", "/journal/air-travel-with-copd-oxygen-requirements"],
    visual: <AltitudeCapsuleShowcase />,
  },
];

const REASONS = [
  ["Speed", "Orders ship within 24 hours and arrive the next business day. Insurance authorization alone often takes longer than that."],
  ["Privacy", "No claim is filed, which means no record with your carrier of what you purchased or why."],
  ["Clarity", "The price on the page is the price at checkout. No adjudication, no surprise balance later."],
];

function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={productHref(p)} className="cx-card rv">
      <span className="ph">
        {p.slug === "inogen-rove-6" ? (
          <video src="/videos/inogen-rove-6.mp4" autoPlay muted loop playsInline aria-label={p.name} />
        ) : (
          p.image && <Image src={p.image} alt={p.name} fill sizes="(min-width: 832px) 33vw, 100vw" />
        )}
      </span>
      <p className="by">{p.brand}</p>
      <h3>{p.name}</h3>
      <p className="ln">{pitchFor(p)?.headline}</p>
      <p className="pr">{p.price === null ? "Call for Pricing" : formatPrice(p.price)}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section className="cx-hero">
        <div className="cx-aurora" aria-hidden="true" />
        <div className="cx-in cx-hero-in">
          <p className="cx-eyebrow">CIRRUS &middot; Oxygen &amp; sleep equipment</p>
          <h1 className="cx-h1">
            <span className="sr-only">
              Portable oxygen concentrators, CPAP and BiPAP machines, delivered to your door.
            </span>
            <span aria-hidden="true">
              Portable oxygen,
              <br />
              ready for
              <span className="rw">
                <span className="rwi">
                  {DESTINATIONS.map((d, i) => (
                    <b key={i}>{d}</b>
                  ))}
                </span>
              </span>
            </span>
          </h1>
          <p className="cx-sub">
            Powerful oxygen and sleep systems. One clear self-pay price. Ships within 24 hours once your prescription clears, delivered the next business day.
          </p>
          <ShopAsk />
          <p className="cx-link">
            <Link href="/concierge">Or talk to a specialist &rsaquo;</Link>
          </p>
        </div>
        <div className="cx-scroll" aria-hidden="true">
          <i />
        </div>
      </section>

      <section className="cx-light cx-statement">
        <div className="cx-in">
          <h2 className="cx-big rv">Freedom never felt so light.</h2>
          <p className="cx-lede rv">
            A concentrator that weighs 2.9 pounds. A CPAP that weighs less than one. And one
            specialist who stays with you from the first question to the front door.
          </p>
        </div>
        <div className="cx-marquee" aria-hidden="true">
          <div>
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span key={i}>{b}</span>
            ))}
          </div>
        </div>
        <div className="cx-in cx-nums">
          {NUMBERS.map(([n, label]) => (
            <div className="rv" key={label}>
              <b>{n.toLocaleString("en-US")}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cx-tiles-wrap">
        <div className="cx-in">
          <h2 className="cx-h2 rv">Find the one made for you.</h2>
        </div>
        <div className="cx-tiles">
          {TILES.map((t) => (
            <div className={`tile ${t.theme}`} style={{ "--pop": t.pop } as React.CSSProperties} key={t.title}>
              <h3>
                <Link href={t.href}>{t.title}</Link>
              </h3>
              <p className="tl2">{t.tag}</p>
              <div className="chips">
                {t.chips.map(([label, href]) => (
                  <Link key={label} className="chip" href={href}>
                    {label}
                  </Link>
                ))}
              </div>
              <div className="art">
                <Image src={t.image} alt={t.alt} width={800} height={600} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cx-dark cx-how">
        <div className="cx-in">
          <h2 className="cx-eyebrow">How it works</h2>
          <ol className="cx-steps">
            {STEPS.map(([title, body], i) => (
              <li className="rv" key={title}>
                <i aria-hidden="true">0{i + 1}</i>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cx-dark cx-story">
        <div className="cx-in cx-story-in">
          <div>
            <p className="cx-eyebrow">The flagship</p>
            <h2 className="cx-big">
              Five pounds.
              <br />
              Up to
              <br />
              16 hours.
            </h2>
            <p className="cx-lede">
              Meet the {flagship.name}. It runs 8 to 16 hours on its battery, the longest of any
              portable we carry, and it&rsquo;s FAA-approved to fly with you.{" "}
              {formatPrice(flagship.price!)}, prescription required.
            </p>
            <div className="cx-row">
              <Link className="cx-cta" href={productHref(flagship)}>
                Shop the {flagship.name.replace(`${flagship.brand} `, "")}
              </Link>
            </div>
          </div>
          <div className="cx-track rv">
            <Image className="shot" src={flagship.image!} alt={flagship.name} width={528} height={700} />
            <h3>{flagship.name}</h3>
            <dl className="cx-specs">
              {flagship.specs?.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="cx-light cx-sec">
        <div className="cx-in">
          <div className="cx-center">
            <h2 className="cx-h2 rv">Three great places to start.</h2>
            <p className="cx-lede rv">
              Our lightest portable, for days that move fast. A six-setting powerhouse, for days that
              go long. And steady, continuous flow for home.
            </p>
          </div>
          <div className="cx-cards">
            {spotlightProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div className="cx-center">
            <div className="cx-row">
              <Link className="cx-btn" href="/oxygen/portable">
                Shop portable oxygen
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cx-dark cx-sec">
        <div className="cx-in">
          {SCIENCE.map((s) => (
            <div className="cx-pair" key={s.title}>
              <div>
                <p className="cx-eyebrow">{s.eyebrow}</p>
                <h2 className="cx-h2 rv">{s.title}</h2>
                <p>{s.body}</p>
                <p>
                  <Link className="cx-more" href={s.link[1]}>
                    {s.link[0]}
                  </Link>
                </p>
              </div>
              <div className="flex justify-center">{s.visual}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cx-light cx-sec">
        <div className="cx-in">
          <h2 className="cx-big rv">We don&rsquo;t bill insurance. On purpose.</h2>
          <p className="cx-lede rv">
            No authorization queue. No claim denied three weeks later. Just one clear price, and your
            equipment on its way.
          </p>
          <div className="cx-three">
            {REASONS.map(([k, v]) => (
              <div className="rv" key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </div>
            ))}
          </div>
          <p className="cx-note">
            <strong>Insurance policy:</strong>{" "}
            Currently we don&rsquo;t accept Insurance, Medicaid, or
            Medicare. All orders are self-pay. This is stated here, at checkout, and in our{" "}
            <Link className="cx-more" href="/faq">
              FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="cx-light pb-[clamp(4.5rem,11vw,9rem)]">
        <div className="cx-in">
          <div className="cx-center">
            <h2 className="cx-h2 rv">Powerful enough for the ICU.</h2>
            <p className="cx-lede rv">
              For hospitals and clinical teams: ventilators from Hamilton Medical, Dräger, Getinge,
              Mindray and Zoll, with one specialist for the whole purchase.
            </p>
          </div>
          <div className="cx-cards">
            {featuredVentilators.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div className="cx-center">
            <div className="cx-row">
              <Link className="cx-btn" href="/ventilators">
                Shop ventilators
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cx-light pb-[clamp(4.5rem,11vw,9rem)]">
        <div className="cx-in cx-center">
          <h2 className="cx-h2 rv">{NEXT_DAY_CITIES} cities. Next business day.</h2>
          <p className="cx-lede rv">
            Big city or small town, you get the same selection, the same price and the same
            specialist on the line.
          </p>
          <div className="cx-chips">
            {sampleCities.map((c) => (
              <Link key={c.slug} href={`/areas-served/${c.slug}`}>
                {c.city}, {c.state}
              </Link>
            ))}
            <Link href="/areas-served">All areas served</Link>
          </div>
        </div>
      </section>

      <section className="cx-dark cx-final">
        <div className="cx-aurora cx-aurora2" aria-hidden="true" />
        <div className="cx-in cx-center">
          <h2 className="cx-big">Breathe easy.</h2>
          <p className="cx-lede">Tell us what you need. One specialist takes it from prescription to doorstep.</p>
          <Link className="cx-cta" href="/concierge">
            Talk to Concierge
          </Link>
          <p className="cx-link">
            <a href={SUPPORT_PHONE_HREF}>Or call {SUPPORT_PHONE}</a>
          </p>
        </div>
      </section>
    </>
  );
}
