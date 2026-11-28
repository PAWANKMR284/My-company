import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Eyebrow } from "./Brand";

const servedAreas = [
  {
    label: "Home base",
    name: "Noida",
    description:
      "Our base in Uttar Pradesh for product strategy, web development, and software engineering.",
  },
  {
    label: "Nearby service area",
    name: "Delhi NCR",
    description:
      "Work with our Noida-based team on websites, business software, mobile apps, and product development.",
  },
  {
    label: "Remote project delivery",
    name: "Varanasi",
    description:
      "Partner with our Noida team for website, software, and mobile app development, with shared scope, regular demos, and a clear handover.",
  },
  {
    label: "Remote project delivery",
    name: "Prayagraj",
    description:
      "Build or improve your website, software product, or mobile app with Empistotech through a structured remote workflow.",
  },
  {
    label: "Nationwide delivery",
    name: "Across India",
    description:
      "Partner with an India-based team from any city, with agreed milestones and transparent progress.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web and software development across India",
  description:
    "Noida-based web development, custom software, mobile app, and product engineering services for businesses across India.",
  provider: {
    "@type": "Organization",
    name: "Empistotech",
    url: "https://empistotech.com/",
  },
  areaServed: [
    { "@type": "City", name: "Noida" },
    { "@type": "AdministrativeArea", name: "Delhi NCR" },
    { "@type": "City", name: "Varanasi" },
    { "@type": "City", name: "Prayagraj" },
    { "@type": "Country", name: "India" },
  ],
  serviceType: [
    "Web development",
    "Custom software development",
    "Mobile app development",
    "Product engineering",
    "Technology consulting",
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://empistotech.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Service areas",
      item: "https://empistotech.com/service-areas",
    },
  ],
};

export function ServiceAreasPage() {
  const title = "Web & Software Development Across India | Empistotech";
  const description =
    "Web and software development from Noida for Delhi NCR, Varanasi, Prayagraj, and businesses across India. Remote delivery for international teams.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <link
          rel="canonical"
          href="https://empistotech.com/service-areas"
        />
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://empistotech.com/service-areas"
        />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:image"
          content="https://empistotech.com/images/empistotech-social-preview.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta
          name="twitter:image"
          content="https://empistotech.com/images/empistotech-social-preview.jpg"
        />
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <div className="service-areas-page">
        <header className="service-areas-hero section-pad">
          <Eyebrow>Based in Noida · Serving across India</Eyebrow>
          <h1>
            Web &amp; software development{" "}
            <br />
            <em>for teams across India.</em>
          </h1>
          <div className="service-areas-intro">
            <p>
              Empistotech is a Noida-based software and digital product
              company. We build websites, custom software, and mobile apps for
              teams in Delhi NCR, Varanasi, Prayagraj, and across India. Our
              remote-first process keeps project scope, milestones, and demos
              clear wherever you are.
            </p>
            <div className="service-areas-base">
              <span>OUR BASE</span>
              <strong>Noida, Uttar Pradesh</strong>
              <small>India-based team · Nationwide delivery</small>
            </div>
          </div>
        </header>

        <section
          className="service-areas-coverage section-pad"
          aria-labelledby="service-areas-heading"
        >
          <div className="service-areas-section-heading">
            <Eyebrow>Where we work</Eyebrow>
            <h2 id="service-areas-heading">
              One team, wherever{" "}
              <br />
              your business is.
            </h2>
          </div>
          <div className="service-areas-grid">
            {servedAreas.map(({ label, name, description }, index) => (
              <article className="service-area-card" key={name}>
                <span className="service-area-number">
                  0{index + 1} / {label}
                </span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="service-areas-process section-pad"
          aria-labelledby="service-process-heading"
        >
          <Eyebrow>How projects run</Eyebrow>
          <h2 id="service-process-heading">
            A clear process.
            <br />
            <em>From anywhere.</em>
          </h2>
          <ol className="service-areas-steps">
            <li>
              <span>01</span>
              <h3>Discover</h3>
              <p>Clarify your users, goals, requirements, and constraints.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Plan</h3>
              <p>Agree the scope, milestones, responsibilities, and timeline.</p>
            </li>
            <li>
              <span>03</span>
              <h3>Build &amp; review</h3>
              <p>Review working demos and share feedback as the product takes shape.</p>
            </li>
            <li>
              <span>04</span>
              <h3>Launch</h3>
              <p>Test, release, and hand over with clear documentation.</p>
            </li>
          </ol>
        </section>

        <section className="service-areas-global section-pad">
          <div>
            <Eyebrow>International teams</Eyebrow>
            <h2>Looking for a development partner in India?</h2>
          </div>
          <div>
            <p>
              Work with a Noida-based Indian team on a clearly scoped web or
              software project. We agree on milestones, communication, and
              handover expectations before development begins.
            </p>
            <Link to="/#contact" className="service-areas-cta">
              Tell us about your project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
