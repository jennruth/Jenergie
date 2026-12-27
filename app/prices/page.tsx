import { bookingUrl } from "../booking";
import type { Metadata } from "next";
import { InfoPage } from "../components/info-page";

export const metadata: Metadata = {
  title: "Sports Massage Prices in Higham Ferrers | Jenergie",
  description:
    "See Jenergie sports massage prices in Higham Ferrers, near Rushden. Appointments start from £30.",
  alternates: {
    canonical: "/prices/",
    types: { "text/markdown": "/prices.md" },
  },
};

export default function PricesPage() {
  return (
    <InfoPage
      eyebrow="Simple, transparent pricing"
      title="Choose the support your body needs."
      intro="Choose the sports massage appointment that best fits what you would like help with. If you are unsure, Jenni can talk you through the options."
    >
      <section className="page-pricing-section">
        <div className="pricing-grid">
          <article className="price-panel price-panel-primary">
            <div className="price-panel-top">
              <div><span>Primary service</span><h2>Sports massage therapy</h2></div>
              <span className="price-badge">SMT</span>
            </div>
            <div className="price-list">
              <div className="price-row">
                <div><strong>Initial Assessment &amp; Treatment</strong><small>New clients: start here</small></div>
                <span>60 min</span><b>£45</b>
              </div>
              <div className="price-row">
                <div><strong>Focused Sports Massage</strong><small>Focused treatment for one area</small></div>
                <span>30 min</span><b>£30</b>
              </div>
              <div className="price-row">
                <div><strong>Sports Massage</strong><small>More time for one or two related areas</small></div>
                <span>60 min</span><b>£45</b>
              </div>
              <div className="price-row">
                <div><strong>Extended Sports Massage</strong><small>A longer treatment without rushing</small></div>
                <span>90 min</span><b>£65</b>
              </div>
            </div>
            <a href="mailto:Jen@jenergie.co.uk?subject=Sports%20massage%20enquiry">Enquire about sports massage <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section>
        <h2>Not sure what to choose?</h2>
        <div>
          <p>New clients should start with Initial Assessment &amp; Treatment. It is 60 minutes, allowing time to discuss what you would like help with, look at how you move and agree a plan before treatment begins. Sports Massage is the regular 60-minute appointment once Jenni knows you. Focused Sports Massage is 30 minutes for one area, Sports Massage is 60 minutes for one or two related areas, and Extended Sports Massage is 90 minutes when you would like that bit longer.</p>
          <p>Contact Jenni if you would like to talk through the options. Sending a message is an enquiry, and your appointment is confirmed directly with Jenni.</p>
          <a className="button button-dark" href={bookingUrl}>Book now <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </InfoPage>
  );
}
