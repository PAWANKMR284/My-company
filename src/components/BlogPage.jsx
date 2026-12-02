import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts, getReadingTime } from "../data/blogPosts";

export function BlogPage() {
  const { slug } = useParams();
  const currentPost = blogPosts.find((post) => post.slug === slug);

  if (!currentPost) {
    return (
      <>
        <Helmet>
          <title>Article Not Found | Empistotech</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="blog-index-page section-pad">
          <div className="blog-index-header">
            <Link className="text-link blog-back-link" to="/blog">
              Back to insights
            </Link>
            <span className="eyebrow blog-eyebrow">404</span>
            <h1>Article not found</h1>
            <p>The article you requested does not exist or may have moved.</p>
          </div>
        </div>
      </>
    );
  }

  const readingTime = getReadingTime(currentPost);
  const canonicalUrl = `https://empistotech.com/blog/${currentPost.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: currentPost.title,
    description: currentPost.excerpt,
    image: [currentPost.image],
    author: {
      "@type": "Person",
      name: currentPost.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Empistotech",
      logo: {
        "@type": "ImageObject",
        url: "https://empistotech.com/empistotech-logo.svg",
      },
    },
    datePublished: currentPost.publishedAt,
    dateModified: currentPost.updatedAt || currentPost.publishedAt,
    articleSection: currentPost.category,
    keywords: currentPost.tags,
    inLanguage: "en-IN",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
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
        name: "Insights",
        item: "https://empistotech.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: currentPost.title,
        item: canonicalUrl,
      },
    ],
  };
  const postTitle = `${currentPost.title} | Empistotech`;

  return (
    <>
      <Helmet>
        <title>{postTitle}</title>
        <link rel="canonical" href={canonicalUrl} />
        <meta name="description" content={currentPost.excerpt} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Empistotech" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={postTitle} />
        <meta property="og:description" content={currentPost.excerpt} />
        <meta property="og:image" content={currentPost.image} />
        <meta property="og:image:alt" content={currentPost.title} />
        <meta property="article:published_time" content={currentPost.publishedAt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={postTitle} />
        <meta name="twitter:description" content={currentPost.excerpt} />
        <meta name="twitter:image" content={currentPost.image} />
        <meta name="twitter:image:alt" content={currentPost.title} />
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <div className="blog-page-shell">
        <div className="blog-page-header section-pad">
          <Link className="text-link blog-back-link" to="/blog">
            All insights
          </Link>
          <p className="blog-page-kicker">{currentPost.category}</p>
          <h1>{currentPost.title}</h1>
          <div className="blog-page-meta">
            <span>{currentPost.author}</span>
            <span>
              {new Date(`${currentPost.publishedAt}T00:00:00Z`).toLocaleDateString(
                "en-IN",
                {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                },
              )}
            </span>
            <span>{readingTime} min read</span>
          </div>
        </div>

        <article className="blog-post section-pad">
          <img
            src={currentPost.image}
            alt={`${currentPost.category}: ${currentPost.title}`}
            className="blog-post-image"
            width="1200"
            height="800"
            fetchPriority="high"
            decoding="async"
          />

          <div className="blog-post-body">
            <p className="blog-post-intro">{currentPost.excerpt}</p>

            {currentPost.sections.map((section) => (
              <section key={section.heading} className="blog-post-section">
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}

            <div className="blog-post-cta">
              <h2>Planning a similar product?</h2>
              <p>
                Talk through your goals and the next useful step with Empistotech.
              </p>
              <Link className="blog-read-link" to="/#contact">
                Discuss your project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
