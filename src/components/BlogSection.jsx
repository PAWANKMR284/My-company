import { Link } from "react-router-dom";
import { blogPosts, getReadingTime } from "../data/blogPosts";

function formatPostDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogSection() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="blog-section section-pad reveal-section" id="blog">
      <div className="section-heading blog-heading">
        <div>
          <span className="eyebrow blog-eyebrow">Product engineering insights</span>
          <h2>
            Ideas for building
            <br />
            <em>better software.</em>
          </h2>
        </div>
        <Link className="text-link blog-link" to="/blog">
          View all insights
        </Link>
      </div>

      <div className="blog-grid">
        {latestPosts.map((post) => (
          <article className="blog-card" key={post.slug}>
            <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
              <div className="blog-card-image-wrap">
                <img
                  src={post.image}
                  alt=""
                  className="blog-card-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Link>
            <div className="blog-card-body">
              <div className="blog-meta-row">
                <span className="blog-category">{post.category}</span>
                <span className="blog-read-time">
                  {formatPostDate(post.publishedAt)}
                </span>
              </div>
              <h3>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.excerpt}</p>
              <div className="blog-card-footer">
                <span>{getReadingTime(post)} min read</span>
                <Link to={`/blog/${post.slug}`}>
                  Read insight <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
