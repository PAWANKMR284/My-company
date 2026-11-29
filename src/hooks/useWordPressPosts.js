import { useEffect, useState } from "react";
import {
  initialWordPressPosts,
  normalizeWordPressPost,
  wordPressSiteUrl,
  wordPressPostsUrl,
} from "../data/wordpressPosts";

async function fetchMedia(featuredMediaId, signal) {
  if (!featuredMediaId) return null;

  try {
    const fields = new URLSearchParams({ _fields: "source_url,alt_text" });
    const response = await fetch(
      `${wordPressSiteUrl}/wp-json/wp/v2/media/${featuredMediaId}?${fields}`,
      { signal, headers: { Accept: "application/json" } },
    );

    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw error;
    return null;
  }
}

export function useWordPressPosts() {
  const [posts, setPosts] = useState(initialWordPressPosts);
  const [feedError, setFeedError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const response = await fetch(wordPressPostsUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`WordPress returned ${response.status}`);
        }

        const responsePosts = await response.json();
        if (!Array.isArray(responsePosts)) {
          throw new Error("WordPress returned an unexpected post list.");
        }

        const postsWithImages = await Promise.all(
          responsePosts.map(async (sourcePost) => {
            const post = normalizeWordPressPost(sourcePost);
            const savedPost = initialWordPressPosts.find(
              (item) => item.slug === post.slug,
            );
            const media =
              !post.image && !savedPost?.image
                ? await fetchMedia(post.featuredMediaId, controller.signal)
                : null;

            return {
              ...savedPost,
              ...post,
              title: post.title || savedPost?.title || "Untitled post",
              category: post.category || savedPost?.category || "Latest story",
              author: post.author || savedPost?.author || "People’s Innovative Minds",
              publishedAt: post.publishedAt || savedPost?.publishedAt || "",
              image:
                post.image || media?.source_url || savedPost?.image || "",
              imageAlt:
                post.imageAlt || media?.alt_text || savedPost?.imageAlt || "",
              excerpt: post.excerpt || savedPost?.excerpt || "",
              link: post.link || savedPost?.link || "#",
            };
          }),
        );

        setPosts(postsWithImages);
        setFeedError(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          setFeedError(true);
        }
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  return { posts, feedError };
}
