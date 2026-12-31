// Every .md file in src/content/blogs is one blog post. Add a file there and the list,
// categories, topics, stats and article page all pick it up. Copy _template.md to start.
const files = import.meta.glob(["../content/blogs/*.md", "!../content/blogs/_*.md"], {
  query: "?raw",
  import: "default",
  eager: true,
});

const WORDS_PER_MINUTE = 200;
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80";

const unique = (list) => [...new Set(list)];

function parsePost(path, raw) {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const [, head = "", body = text] = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];

  const meta = {};
  for (const line of head.split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0) meta[line.slice(0, colon).trim().toLowerCase()] = line.slice(colon + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
  }

  const slug = path.split("/").pop().replace(/\.md$/, "");
  const time = Date.parse(meta.date);
  const minutes = Math.max(1, Math.round(body.trim().split(/\s+/).length / WORDS_PER_MINUTE));
  return {
    slug,
    title: meta.title || slug.replace(/-/g, " "),
    time: Number.isNaN(time) ? 0 : time,
    date: Number.isNaN(time) ? "" : new Date(time).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
    minutes,
    read: `${minutes} min read`,
    category: meta.category || "General",
    tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    author: meta.author || "Admin",
    img: meta.image || DEFAULT_IMAGE,
    video: meta.video || "",
    short: meta.excerpt || "",
    body: body.trim(),
  };
}

// Newest first
export const posts = Object.entries(files)
  .map(([path, raw]) => parsePost(path, raw))
  .sort((a, b) => b.time - a.time || b.slug.localeCompare(a.slug));

export const categories = unique(posts.map((p) => p.category));
export const topics = unique(posts.flatMap((p) => p.tags));

export const blogStats = {
  articles: posts.length,
  categories: categories.length,
  authors: unique(posts.map((p) => p.author)).length,
  minutes: posts.reduce((sum, p) => sum + p.minutes, 0),
};

export const findPost = (slug) => posts.find((p) => p.slug === slug);

// Same category first, then the newest of the rest
export function relatedPosts(post, count = 3) {
  const others = posts.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, count);
}

const tones = {
  "Artificial Intelligence": "ac-lime",
  Technology: "ac-mint",
  SEO: "ac-butter",
  "Web Development": "ac-sage",
};
const spareTones = ["ac-mint", "ac-butter", "ac-lime", "ac-sage"];
// New categories get a colour automatically
export const toneOf = (category) => tones[category] ?? spareTones[Math.max(0, categories.indexOf(category)) % spareTones.length];
