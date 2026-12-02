import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { Eyebrow } from "./Brand";
import { servicePageBySlug } from "../data/servicePages";

const siteUrl = "https://empistotech.com";

export function ServiceDetailPage() {
  const { slug } = useParams();
  const page = servicePageBySlug[slug];

  if (!page) {
    return (
      <div className="blog-index-page section-pad">
        <Helmet>
          <title>Service Not Found | Empistotech</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="blog-index-header">
          <span className="eyebrow blog-eyebrow">Service</span>
          <h1>Service not found</h1>
          <p>The service page you requested does not exist or may have moved.</p>
          <Link className="text-link blog-back-link" to="/#services">
            Explore all services
          </Link>
        </div>
      </div>
    );
  }

  const canonicalUrl = `${siteUrl}/services/${page.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.title,
        description: page.metaDescription,
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        mainEntity: { "@id": `${canonicalUrl}#service` },
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: page.heading.replace(/\.$/, ""),
        serviceType: page.eyebrow.split(" · ")[0],
        description: page.intro,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: [
          { "@type": "City", name: "Noida" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
          { "@type": "Country", name: "India" },
        ],
        url: canonicalUrl,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.eyebrow.split(" · ")[0],
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: page.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  const relatedPages = page.relatedServices
    .map((relatedSlug) => servicePageBySlug[relatedSlug])
    .filter(Boolean);

  return (
    <>
      <Helmet>
        <title>{page.title}</title>
        <link rel="canonical" href={canonicalUrl} />
        <meta name="description" content={page.metaDescription} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Empistotech" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.metaDescription} />
        <meta
          property="og:image"
          content={`${siteUrl}/images/empistotech-social-preview.jpg`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.metaDescription} />
        <meta
          name="twitter:image"
          content={`${siteUrl}/images/empistotech-social-preview.jpg`}
        />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="service-detail-page">
        <header className="service-detail-hero section-pad">
          <Link className="text-link service-detail-back" to="/#services">
            All services
          </Link>
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1>{page.heading}</h1>
          <div className="service-detail-intro">
            <p>{page.intro}</p>
            <aside>
              <span>WHO IT HELPS</span>
              <p>{page.fit}</p>
            </aside>
          </div>
          <Link className="service-detail-cta" to="/#contact">
            Discuss your project <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <section className="service-detail-deliverables section-pad" aria-labelledby="service-deliverables-heading">
          <div>
            <Eyebrow>What we can deliver</Eyebrow>
            <h2 id="service-deliverables-heading">A clear scope, shaped around the work.</h2>
          </div>
          <ul>
            {page.deliverables.map((deliverable) => (
              <li key={deliverable}>{deliverable}</li>
            ))}
          </ul>
        </section>

        <div className="service-detail-content section-pad">
          {page.sections.map(({ heading, body }, index) => (
            <section key={heading}>
              <span>0{index + 1}</span>
              <div>
                <h2>{heading}</h2>
                <p>{body}</p>
              </div>
            </section>
          ))}
        </div>

        <section className="service-detail-faq section-pad" aria-labelledby="service-faq-heading">
          <div>
            <Eyebrow>Good to know</Eyebrow>
            <h2 id="service-faq-heading">Questions, answered.</h2>
          </div>
          <div className="service-detail-faq-list">
            {page.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="service-detail-related section-pad" aria-labelledby="related-services-heading">
          <Eyebrow>Related services</Eyebrow>
          <h2 id="related-services-heading">Explore the next step.</h2>
          <div>
            {relatedPages.map((relatedPage) => (
              <Link key={relatedPage.slug} to={`/services/${relatedPage.slug}`}>
                {relatedPage.eyebrow.split(" · ")[0]} <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <Link to="/#services">All services <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </div>
    </>
  );
}
