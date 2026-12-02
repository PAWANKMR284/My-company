import { Link } from "react-router-dom";
import { services } from "../data/siteContent";

const servicePageSlugs = {
  "Full-Stack Development": "web-development",
  "Web App Development": "web-development",
  "Mobile & Desktop App Development": "mobile-app-development",
  "MVP Development": "mvp-development",
  "Tech Consulting": "technology-consulting",
  "Custom Business Software": "custom-software-development",
  "Workflow Automation & Integrations": "workflow-automation",
};

export function ServiceList() {
  return (
    <div className="service-list">
      {services.map(({ number, title, kicker, summary, details }) => {
        const servicePageSlug = servicePageSlugs[title];

        return (
          <article className="service-row" key={number}>
            <div className="service-head">
              <span className="service-number">{number}</span>
              <div>
                <h3>
                  {servicePageSlug ? (
                    <Link to={`/services/${servicePageSlug}`}>{title}</Link>
                  ) : (
                    title
                  )}
                </h3>
                {kicker && <p className="service-kicker">{kicker}</p>}
              </div>
            </div>

            <p className="service-summary">{summary}</p>

            <div className="service-meta">
              <span className="service-meta-label">What&apos;s included</span>
              <ul className="service-tags">
                {details.map((item) => (
                  <li key={`${number}-${item}`}>{item}</li>
                ))}
              </ul>
            </div>

            {servicePageSlug ? (
              <Link
                className="service-arrow"
                to={`/services/${servicePageSlug}`}
                aria-label={`Learn more about ${title}`}
              >
                ↗
              </Link>
            ) : (
              <span className="service-arrow" aria-hidden="true">
                ↗
              </span>
            )}
          </article>
        );
      })}
    </div>
  );
}
