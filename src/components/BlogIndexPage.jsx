import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts, getReadingTime } from "../data/blogPosts";

const canonicalUrl = "https://empistotech.com/blog";
const blogDescription =
  "Practical insights on web development, software architecture, product design, MVP planning, and AI workflow automation from Empistotech.";

function formatPostDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogIndexPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Software Development Insights | Empistotech",
    description: blogDescription,
    url: canonicalUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${canonicalUrl}/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <Helmet>
        <title>Software Development Insights | Empistotech</title>
        <link rel="canonical" href={canonicalUrl} />
        <meta name="description" content={blogDescription} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Empistotech" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content="Software Development Insights | Empistotech" />
        <meta property="og:description" content={blogDescription} />
        <meta
          property="og:image"
          content="https://empistotech.com/images/empistotech-social-preview.jpg"
        />
        <meta
          property="og:image:alt"
          content="Empistotech software development team"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Software Development Insights | Empistotech" />
        <meta name="twitter:description" content={blogDescription} />
        <meta
          name="twitter:image"
          content="https://empistotech.com/images/empistotech-social-preview.jpg"
        />
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
      </Helmet>

      <div className="blog-index-page section-pad">
        <div className="blog-index-header">
          <Link className="text-link blog-back-link" to="/">
            Back to home
          </Link>
          <span className="eyebrow blog-eyebrow">
            Practical notes from Empistotech
          </span>
          <h1>Software development insights</h1>
          <p>{blogDescription}</p>
        </div>

        <div className="blog-index-grid">
          {blogPosts.map((post) => (
            <article className="blog-index-card" key={post.slug}>
              <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                <img
                  src={post.image}
                  alt=""
                  sizes="(max-width: 760px) 100vw, 50vw"
                  className="blog-index-image"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="blog-index-body">
                <div className="blog-meta-row">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-read-time">
                    {formatPostDate(post.publishedAt)} · {getReadingTime(post)} min read
                  </span>
                </div>
                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-read-link"
                  aria-label={`Read ${post.title}`}
                >
                  Read insight <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
