import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { formatWordPressDate } from "../data/wordpressPosts";
import { useWordPressPosts } from "../hooks/useWordPressPosts";

const blogDescription =
  "Stories and practical ideas on everyday life, community, culture, education, sustainability, and innovation from People’s Innovative Minds.";

export function BlogIndexPage() {
  const { posts, feedError } = useWordPressPosts();

  return (
    <>
      <Helmet>
        <title>Stories &amp; Ideas | Empistotech</title>
        <link rel="canonical" href="https://empistotech.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Empistotech" />
        <meta property="og:url" content="https://empistotech.com/blog" />
        <meta property="og:title" content="Stories &amp; Ideas | Empistotech" />
        <meta name="description" content={blogDescription} />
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
        <meta name="twitter:title" content="Stories &amp; Ideas | Empistotech" />
        <meta name="twitter:description" content={blogDescription} />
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
          <span className="eyebrow blog-eyebrow">
            Stories from People’s Innovative Minds
          </span>
          <h1>Blog</h1>
        </div>

        {feedError && (
          <p className="blog-feed-status" role="status">
            Showing the latest saved posts. The live WordPress feed could not be
            refreshed.
          </p>
        )}

        {posts.length === 0 ? (
          <div className="blog-index-grid">
            <article className="blog-index-card">
              <div className="blog-index-body">
                <h2>No posts yet</h2>
                <p>New stories are on the way. Check back soon.</p>
              </div>
            </article>
          </div>
        ) : (
          <div className="blog-index-grid">
            {posts.map((post) => (
              <article className="blog-index-card" key={post.slug}>
                {post.image && (
                  <img
                    src={post.image}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    alt={post.imageAlt || post.title}
                    className="blog-index-image"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="blog-index-body">
                  <div className="blog-meta-row">
                    <span className="blog-category">{post.category}</span>
                    <span className="blog-read-time">
                      {formatWordPressDate(post.publishedAt)}
                    </span>
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <a
                    href={post.link}
                    className="blog-read-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read post <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
