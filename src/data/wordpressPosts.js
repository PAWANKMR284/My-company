const defaultWordPressSite = "https://creative-lime-dinosaur-51.hostingersite.com";

export const wordPressSiteUrl = (
  import.meta.env.VITE_WORDPRESS_SITE_URL || defaultWordPressSite
).replace(/\/+$/, "");

const postFields = [
  "id",
  "slug",
  "date",
  "link",
  "author",
  "categories",
  "featured_media",
  "title",
  "excerpt",
  "_embedded",
].join(",");

const postQuery = new URLSearchParams({
  per_page: "100",
  _embed: "1",
  _fields: postFields,
});

export const wordPressPostsUrl = `${wordPressSiteUrl}/wp-json/wp/v2/posts?${postQuery}`;

export const initialWordPressPosts = [
  {
    slug: "delhi-students-140-air-purifier-project-vayu",
    title:
      "Two Delhi Students Turned Ordinary Fans Into ₹140 Air Purifiers. Their Mission Could Change Classrooms.",
    category: "Innovation Stories",
    author: "People’s Innovative Minds",
    publishedAt: "2026-11-26T08:55:24",
    image:
      "https://creative-lime-dinosaur-51.hostingersite.com/wp-content/uploads/2026/11/project-vayu-classroom-air-filter.webp",
    excerpt:
      "Two Delhi students are helping schools tackle indoor air pollution with Project Vayu, a low-cost filter that turns ordinary classroom fans into air filtration systems.",
    link: "https://creative-lime-dinosaur-51.hostingersite.com/delhi-students-140-air-purifier-project-vayu/",
  },
  {
    slug: "a-shared-calendar-can-ease-chore-tension",
    title: "A Shared Calendar Can Ease Chore Tension",
    category: "Everyday Life",
    author: "People’s Innovative Minds",
    publishedAt: "2026-11-17T08:21:54",
    image:
      "https://creative-lime-dinosaur-51.hostingersite.com/wp-content/uploads/2026/11/product_2.webp",
    excerpt:
      "Household chores often turn into an argument about who remembered what. A simple shared calendar can make the invisible work easier to see and renegotiate.",
    link: "https://creative-lime-dinosaur-51.hostingersite.com/a-shared-calendar-can-ease-chore-tension/",
  },
  {
    slug: "make-community-meetings-easier-to-join",
    title: "Make Community Meetings Easier to Join",
    category: "Community",
    author: "People’s Innovative Minds",
    publishedAt: "2026-11-17T08:21:54",
    image:
      "https://creative-lime-dinosaur-51.hostingersite.com/wp-content/uploads/2026/11/product_1-1.webp",
    excerpt:
      "A meeting can have a good purpose and still feel hard to enter. A clear invitation, a useful agenda, and room for quieter voices can change the experience.",
    link: "https://creative-lime-dinosaur-51.hostingersite.com/make-community-meetings-easier-to-join/",
  },
  {
    slug: "a-neighborhood-tool-library-starts-small",
    title: "A Neighborhood Tool Library Starts Small",
    category: "Community",
    author: "People’s Innovative Minds",
    publishedAt: "2026-11-17T08:21:54",
    image:
      "https://creative-lime-dinosaur-51.hostingersite.com/wp-content/uploads/2026/11/product_0-1.webp",
    excerpt:
      "A drill used once a year does not need to sit in every garage. A small, well-organized lending shelf can make sharing useful without making it complicated.",
    link: "https://creative-lime-dinosaur-51.hostingersite.com/a-neighborhood-tool-library-starts-small/",
  },
];

function getPlainText(html) {
  const container = document.createElement("div");
  container.innerHTML = html || "";
  return container.textContent.replace(/\s+/g, " ").trim();
}

function asList(value) {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

export function normalizeWordPressPost(post) {
  const embedded = post._embedded || {};
  const featuredMedia = asList(embedded["wp:featuredmedia"])[0];
  const terms = asList(embedded["wp:term"]).flatMap(asList);
  const category = terms.find((term) => term.taxonomy === "category");
  const author = asList(embedded.author)[0];

  return {
    slug: post.slug,
    title: getPlainText(post.title?.rendered),
    category: category?.name || "Latest story",
    author: author?.name || "People’s Innovative Minds",
    publishedAt: post.date,
    featuredMediaId: post.featured_media || featuredMedia?.id || null,
    image: featuredMedia?.source_url || "",
    imageAlt: featuredMedia?.alt_text || "",
    excerpt: getPlainText(post.excerpt?.rendered),
    link: post.link || `${wordPressSiteUrl}/${post.slug}/`,
  };
}

export function formatWordPressDate(date) {
  if (!date) return "";

  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return "";

  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
