import { bookingUrl } from "./booking";
import Link from "next/link";
import { MobileNav } from "./components/mobile-nav";

const Arrow = () => <span aria-hidden="true">↗</span>;
const siteUrl = "https://jenergie.co.uk";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: "Jenergie",
    alternateName: "Jenergie Sports Massage Therapy",
    inLanguage: "en-GB",
    publisher: { "@id": `${siteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${siteUrl}/#business`,
    parentOrganization: { "@id": `${siteUrl}/#organization` },
    name: "Jenergie",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brand/jenergie-icon.png`,
    image: `${siteUrl}/og.png`,
    description:
      "Tailored sports massage therapy in Higham Ferrers, near Rushden, serving clients across North Northamptonshire.",
    telephone: "+447547254349",
    email: "Jen@jenergie.co.uk",
    priceRange: "£30 to £65",
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "09:00", closes: "17:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "08:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "09:00", closes: "17:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "10:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "12:00", closes: "16:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "16:00" },
    ],
    knowsAbout: [
      "Sports massage therapy",
      "Muscle tension and mobility",
      "Recovery and movement",
      "Massage maintenance",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Higham Ferrers",
      addressRegion: "North Northamptonshire",
      addressCountry: "GB",
    },
    areaServed: [
      { "@type": "City", name: "Higham Ferrers" },
      { "@type": "City", name: "Rushden" },
      { "@type": "AdministrativeArea", name: "North Northamptonshire" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Jenergie sports massage treatments",
      url: `${siteUrl}/prices/`,
      itemListElement: [
        { "@type": "Offer", price: "45", priceCurrency: "GBP", itemOffered: { "@type": "Service", name: "Initial Assessment & Treatment", serviceType: "Sports massage therapy" } },
        { "@type": "Offer", price: "30", priceCurrency: "GBP", itemOffered: { "@type": "Service", name: "Focused Sports Massage", serviceType: "Sports massage therapy" } },
        { "@type": "Offer", price: "45", priceCurrency: "GBP", itemOffered: { "@type": "Service", name: "Sports Massage", serviceType: "Sports massage therapy" } },
        { "@type": "Offer", price: "65", priceCurrency: "GBP", itemOffered: { "@type": "Service", name: "Extended Sports Massage", serviceType: "Sports massage therapy" } },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Jenergie",
    alternateName: "Jenergie Sports Massage Therapy",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brand/jenergie-icon.png`,
    description:
      "Jenergie provides tailored sports massage therapy in Higham Ferrers, near Rushden, for clients across North Northamptonshire.",
    email: "Jen@jenergie.co.uk",
    telephone: "+447547254349",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer enquiries",
      email: "Jen@jenergie.co.uk",
      telephone: "+447547254349",
      areaServed: "GB",
      availableLanguage: "English",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Higham Ferrers",
      addressRegion: "North Northamptonshire",
      addressCountry: "GB",
    },
  },
];

const BrandLockup = ({ dark = false }: { dark?: boolean }) => (
  <span className={`brand-lockup${dark ? " brand-lockup-dark" : ""}`}>
    <img className="lockup-icon" src="/brand/jenergie-icon.png" alt="" />
    <span className="lockup-copy">
      <strong>Jenergie</strong>
      <small>Sports Massage Therapy</small>
    </span>
  </span>
);

const pages = [
  { number: "01", title: "Treatments", copy: "Explore tailored sports massage, recovery support and regular maintenance.", href: "/treatments/" },
  { number: "02", title: "Prices", copy: "See appointment lengths and clear prices for every Jenergie service.", href: "/prices/" },
  { number: "03", title: "About Jenergie", copy: "Learn about Jenni's practical, personal approach and the local practice.", href: "/about/" },
  { number: "04", title: "FAQs", copy: "Find answers about your first visit, prices, booking and cancellations.", href: "/faq/" },
];

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <nav className="nav shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Jenergie home"><BrandLockup /></Link>
        <div className="nav-links">
          <Link href="/treatments/">Treatments</Link>
          <Link href="/prices/">Prices</Link>
          <Link href="/about/">About</Link>
          <Link href="/faq/">FAQs</Link>
          <Link href="/contact/">Contact</Link>
        </div>
        <MobileNav />
        <Link className="button button-small" href={bookingUrl}>Book now <Arrow /></Link>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" /> Sports massage · Higham Ferrers</p>
          <h1 className="tagline-heading">Energy for your body.<br /><em>Care for your muscles.</em></h1>
          <p className="hero-intro">
            Tailored sports massage therapy with Jenni, a Level 3 qualified therapist in Higham Ferrers, near Rushden. Appointments from £30, with evening and Saturday availability.
          </p>
          <div className="hero-actions">
            <Link className="button" href={bookingUrl}>Book now <Arrow /></Link>
            <Link className="text-link" href="/treatments/">Explore treatments <Arrow /></Link>
          </div>
        </div>

        <div className="energy-stage treatment-stage" aria-label="Jenergie sports massage planned around your body and goals">
          <div className="sun-orbit orbit-one" />
          <div className="sun-orbit orbit-two" />
          <img className="body-mark" src="/brand/jenergie-icon.png" alt="" />
          <div className="energy-core treatment-core"><span className="core-label">TAILORED</span><strong>YOU</strong><small>at the centre</small></div>
          <div className="system-card card-solar"><span className="system-icon tension-icon" aria-hidden="true" /><span><small>Release</small><strong>Muscular tension</strong></span><i className="status-dot" /></div>
          <div className="system-card card-home"><span className="system-icon mobility-icon" aria-hidden="true" /><span><small>Restore</small><strong>Better movement</strong></span><i className="status-dot" /></div>
          <div className="system-card card-battery"><span className="system-icon recovery-icon" aria-hidden="true" /><span><small>Support</small><strong>Recovery</strong></span><i className="status-dot" /></div>
          <div className="stage-caption"><span>Sports massage therapy</span><span>Recovery and maintenance</span></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Why choose Jenergie">
        <div className="shell trust-inner"><span>Level 3 qualified</span><i /><span>Appointments from £30</span><i /><span>Evenings &amp; Saturdays</span><i /><span>Higham Ferrers, near Rushden</span></div>
      </section>

      <section className="home-pages section shell" aria-labelledby="explore-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore Jenergie</p>
            <h2 id="explore-heading">Everything you need<br /><em>to get started.</em></h2>
          </div>
          <p>Explore treatments, check current prices, learn what to expect and contact Jenni when you are ready.</p>
        </div>
        <div className="route-grid">
          {pages.map((page) => (
            <Link className="route-card" href={page.href} key={page.number}>
              <span>{page.number}</span><h3>{page.title}</h3><p>{page.copy}</p><strong>View page <Arrow /></strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-areas section shell" id="areas" aria-labelledby="areas-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Areas served</p><h2 id="areas-heading">Local care from<br /><em>Higham Ferrers.</em></h2></div>
          <p>Jenergie welcomes clients from nearby towns. Each guide explains the services available and what to know before travelling.</p>
        </div>
        <div className="location-link-grid location-link-grid-home">
          <Link href="/wellingborough/">Wellingborough <Arrow /></Link>
          <Link href="/burton-latimer/">Burton Latimer <Arrow /></Link>
          <Link href="/raunds/">Raunds <Arrow /></Link>
          <Link href="/podington/">Podington <Arrow /></Link>
          <Link href="/irchester/">Irchester <Arrow /></Link>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-main">
          <div className="footer-brand-column"><Link className="brand footer-brand" href="/" aria-label="Jenergie home"><BrandLockup dark /></Link></div>
          <p>Move freely.<br />Feel stronger.</p>
          <div className="footer-links">
            <div><span>Explore</span><Link href="/treatments/">Treatments</Link><Link href="/prices/">Prices</Link><Link href="/about/">About Jenergie</Link><Link href="/faq/">FAQs</Link><Link href="/cancellation-policy/">Cancellation policy</Link><Link href="/privacy/">Privacy</Link></div>
            <div><span>Connect</span><a href="mailto:Jen@jenergie.co.uk?subject=Sports%20massage%20enquiry">Jen@jenergie.co.uk</a><a href="tel:+447547254349">07547 254349</a><Link href="/contact/">Contact Jenni</Link></div>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Jenergie · Higham Ferrers · Rushden · North Northamptonshire</span>
          <span>Energy for your body. Care for your muscles.</span>
          <button className="cookie-settings" type="button" data-cookie-settings>Cookie settings</button>
        </div>
      </footer>

    </main>
  );
}
