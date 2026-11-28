import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts, getReadingTime } from "../data/blogPosts";

export function BlogIndexPage() {
  return (
    <>
      <Helmet>
        <title>Web Development &amp; Product Insights | Empistotech</title>
        <link rel="canonical" href="https://empistotech.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Empistotech" />
        <meta property="og:url" content="https://empistotech.com/blog" />
        <meta
          property="og:title"
          content="Web Development &amp; Product Insights | Empistotech"
        />
        <meta
          name="description"
          content="Practical insights on web development, software architecture, UI/UX, startup MVPs, and AI from Empistotech, a Noida-based technology team."
        />
        <meta
          property="og:description"
          content="Practical insights on web development, software architecture, UI/UX, startup MVPs, and AI from Empistotech, a Noida-based technology team."
        />
        <meta
          property="og:image"
          content="https://empistotech.com/images/empistotech-social-preview.jpg"
        />
        <meta
          property="og:image:alt"
          content="Empistotech software development team"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Web Development &amp; Product Insights | Empistotech"
        />
        <meta
          name="twitter:description"
          content="Practical insights on web development, software architecture, UI/UX, startup MVPs, and AI from Empistotech, a Noida-based technology team."
        />
        <meta
          name="twitter:image"
          content="https://empistotech.com/images/empistotech-social-preview.jpg"
        />
        <meta name="robots" content="index, follow, max-image-preview:large" />
      </Helmet>

      <div className="blog-index-page section-pad">
        <div className="blog-index-header">
          <Link className="text-link blog-back-link" to="/">
            ← Back to home
          </Link>
          <span className="eyebrow blog-eyebrow">Insights & guides</span>
          <h1>Blog</h1>
        </div>

        {blogPosts.length === 0 ? (
          <div className="blog-index-grid">
            <article className="blog-index-card">
              <div className="blog-index-body">
                <h2>No posts yet</h2>
                <p>New insights are on the way. Check back soon.</p>
              </div>
            </article>
          </div>
        ) : (
          <div className="blog-index-grid">
            {blogPosts.map((post) => {
              const readingTime = getReadingTime(post);
              const imageUrl = new URL(post.image);
              const imageSrcSet = [700, 1200]
                .map((width) => {
                  const resizedImageUrl = new URL(imageUrl);
                  resizedImageUrl.searchParams.set("w", String(width));
                  return `${resizedImageUrl.href} ${width}w`;
                })
                .join(", ");

              return (
                <article className="blog-index-card" key={post.slug}>
                  <img
                    src={post.image}
                    srcSet={imageSrcSet}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    alt={post.title}
                    className="blog-index-image"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="blog-index-body">
                    <div className="blog-meta-row">
                      <span className="blog-category">{post.category}</span>
                      <span className="blog-read-time">{readingTime} min read</span>
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="blog-read-link">
                      Read article <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
