import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts, getReadingTime } from "../data/blogPosts";

export function BlogIndexPage() {
  return (
    <>
      <Helmet>
        <title>Blog | Empistotech</title>
        <link rel="canonical" href="https://empistotech.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://empistotech.com/blog" />
        <meta property="og:title" content="Blog | Empistotech" />
        <meta
          name="description"
          content="Explore practical insights on architecture, design, startups, and AI from Empistotech."
        />
        <meta
          property="og:description"
          content="Explore practical insights on architecture, design, startups, and AI from Empistotech."
        />
        <meta name="robots" content="index, follow, max-image-preview:large" />
      </Helmet>

      <main className="blog-index-page section-pad">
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

              return (
                <article className="blog-index-card" key={post.slug}>
                  <img
                    src={post.image}
                    srcSet={`${post.image}&w=700 700w, ${post.image}&w=1200 1200w`}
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
      </main>
    </>
  );
}
