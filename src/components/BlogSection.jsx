import { Link } from "react-router-dom";
import { formatWordPressDate } from "../data/wordpressPosts";
import { useWordPressPosts } from "../hooks/useWordPressPosts";

export function BlogSection() {
  const { posts, feedError } = useWordPressPosts();
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="blog-section section-pad reveal-section" id="blog">
      <div className="section-heading blog-heading">
        <div>
          <span className="eyebrow blog-eyebrow">Latest insights</span>
          <h2>
            Blog &amp; ideas
            <br />
            <em>worth reading.</em>
          </h2>
        </div>
        <Link className="text-link blog-link" to="/blog">
          View all posts
        </Link>
      </div>

      {feedError && (
        <p className="blog-feed-status" role="status">
          Showing the latest saved posts. The live WordPress feed could not be
          refreshed.
        </p>
      )}
      <div className="blog-grid">
        {latestPosts.length === 0 ? (
          <p className="blog-feed-status">No published posts yet.</p>
        ) : (
          latestPosts.map((post) => (
            <article className="blog-card" key={post.slug}>
              {post.image && (
                <div className="blog-card-image-wrap">
                  <img
                    src={post.image}
                    sizes="(max-width: 760px) 100vw, 33vw"
                    alt={post.imageAlt || post.title}
                    className="blog-card-image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div className="blog-card-body">
                <div className="blog-meta-row">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-read-time">
                    {formatWordPressDate(post.publishedAt)}
                  </span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-card-footer">
                  <span>{post.author}</span>
                  <a href={post.link} target="_blank" rel="noopener noreferrer">
                    Read post <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
