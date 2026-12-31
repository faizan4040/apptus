import { useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, Search, SearchX } from "lucide-react";
import BannerMedia from "../components/BannerMedia";
import { ClayStyles, Rise } from "../components/Clay";
import { BlogCard, Newsletter, PostLink, PostMeta, ReadMore } from "../components/BlogParts";
import { blogStats, categories, posts, toneOf, topics } from "../data/blogs";

const PAGE_SIZE = 5;

// Top banner of the blog page. Fill `video` to show a video, leave it "" to show the image.
// video: a file in public/videos ("videos/my-clip.mp4"), a full .mp4 link, or a YouTube/Vimeo link.
const BANNER = {
  video: "",
  image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600&q=80",
  alt: "Laptop, coffee and notebook on a writing desk",
};

const countIn = (cat) => posts.filter((p) => cat === "All" || p.category === cat).length;

// Matches the start of any word in the title, excerpt, category or tag
function matches(post, query) {
  const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!q) return true;
  return new RegExp(`(^|[^a-z0-9])${q}`, "i").test(`${post.title} ${post.short} ${post.category} ${post.tags.join(" ")}`);
}

function scrollToId(id) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
}

function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
  );
}

/* ── Hero ── */
function BlogHero() {
  // Rendered in one place only, so a video never loads or plays twice
  const isWide = useMediaQuery("(min-width: 768px)");
  const banner = <BannerMedia {...BANNER} className="h-full w-full" />;
  return (
    <section className="ac-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <div className="ac-clay ac-hero-panel relative flex w-full md:items-center">
        {isWide && <div className="absolute inset-y-4 right-4 w-[38%] xl:w-[42%]">{banner}</div>}

        <span aria-hidden="true" className="ac-clay ac-ball ac-butter ac-float absolute bottom-[9%] right-[37%] hidden h-24 w-24 xl:block" />
        <span aria-hidden="true" className="ac-clay ac-ball ac-lime ac-float absolute bottom-[23%] right-[33.5%] hidden h-12 w-12 xl:block" style={{ animationDelay: "-2.5s" }} />

        {/* Rotating badge */}
        <div className="ac-clay ac-ball ac-ink absolute right-4 top-4 z-20 h-24 w-24 sm:right-8 sm:top-8 xl:right-10 xl:top-10 xl:h-36 xl:w-36">
          <svg viewBox="0 0 120 120" className="ac-spin h-full w-full" role="img" aria-label="Kodavvy blog, insights and news">
            <defs>
              <path id="blog-badge-ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
            </defs>
            <text fontSize="10" fill="#B7F63B" fontWeight="bold">
              <textPath href="#blog-badge-ring" textLength="268" lengthAdjust="spacing">KODAVVY BLOG · INSIGHTS · NEWS ·</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="ac-clay ac-ball ac-flat ac-lime flex h-11 w-11 items-center justify-center text-[#14170F] xl:h-14 xl:w-14">
              <ArrowUpRight className="h-6 w-6 xl:h-7 xl:w-7" strokeWidth={2.5} aria-hidden="true" />
            </span>
          </span>
        </div>

        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 pb-4 pt-7 sm:px-8 sm:py-[min(4svh,2rem)] md:block">
          <div className="pointer-events-auto md:max-w-[56%] xl:max-w-[60%]">
            <Rise>
              <p className="ac-clay ac-chip ac-sage mb-[min(3svh,1.5rem)] inline-block px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] sm:px-5 sm:tracking-[0.16em] sm:text-sm">Latest News &amp; Blogs</p>
            </Rise>
            <Rise delay={0.1}>
              <h1 className="text-[clamp(2.6rem,min(12vw,8svh),4rem)] font-black leading-[1.05] md:text-[clamp(2.5rem,min(4.6vw,9.2svh),5rem)]">
                Get Our Latest{" "}
                <span className="ac-clay ac-hero-pill ac-lime mt-2">Insights</span>{" "}
                <span className="whitespace-nowrap">&amp; News</span>
              </h1>
              <p className="mt-[min(2.5svh,1.25rem)] max-w-lg text-base leading-relaxed text-[#48523A] xl:[@media(min-height:760px)]:text-lg">
                Stay ahead in the tech world with kodavvy's expert insights on AI, web development, digital strategy, and industry trends that drive real growth.
              </p>
              <div className="mt-[min(3.5svh,1.75rem)] flex flex-wrap gap-2.5 sm:gap-4">
                <button type="button" onClick={() => scrollToId("articles")} className="ac-clay ac-chip ac-btn ac-ink inline-flex items-center gap-2 px-4 py-3.5 text-[15px] font-bold sm:gap-3 sm:px-8 sm:text-base md:px-6 xl:px-8">
                  Explore Articles <ArrowDown className="h-5 w-5 text-[#B7F63B]" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => scrollToId("newsletter")} className="ac-clay ac-chip ac-btn inline-flex items-center px-4 py-3.5 text-[15px] font-bold sm:px-8 sm:text-base md:px-6 xl:px-8">
                  Subscribe
                </button>
              </div>
            </Rise>
          </div>

          {!isWide && <div className="pointer-events-auto relative mt-5 min-h-28 grow"><div className="absolute inset-0">{banner}</div></div>}
        </div>
      </div>
    </section>
  );
}

/* ── Ticker ── */
function Ticker() {
  const items = ["Latest Blogs", "AI Insights", "Tech News", "Web Development", "SEO Tips", "GenAI Updates", "Digital Growth"];
  const tones = ["ac-lime", "", "ac-sage", "ac-ink", "ac-butter", "", "ac-mint"];
  return (
    <div className="overflow-hidden pb-6 pt-10">
      <div className="ac-marquee flex py-5">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex">
            {items.map((item, i) => (
              <li key={item} className={`ac-clay ac-chip ${tones[i]} mr-5 whitespace-nowrap px-7 py-4 text-base font-bold`}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* ── Posts ── */
function FeaturedPost({ post }) {
  return (
    <article className="ac-clay ac-lift relative grid p-4 sm:p-5 lg:grid-cols-[1.15fr_1fr]">
      <img src={post.img} alt="" className="h-64 w-full rounded-[24px] object-cover sm:h-96 lg:h-full lg:min-h-[440px]" />
      <div className="flex flex-col px-3 pb-5 pt-8 sm:px-6 lg:px-12 lg:py-10">
        <div className="mb-8 flex flex-wrap gap-3">
          <span className="ac-clay ac-chip ac-ink px-5 py-2.5 text-sm font-bold text-[#B7F63B]">Featured</span>
          <span className={`ac-clay ac-chip ${toneOf(post.category)} px-5 py-2.5 text-sm font-bold`}>{post.category}</span>
        </div>
        <h3 className="mt-auto text-balance text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl xl:text-5xl"><PostLink post={post} /></h3>
        <p className="mb-8 mt-5 max-w-[56ch] leading-relaxed text-[#3A4330] md:text-lg">{post.short}</p>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <PostMeta post={post} />
          <ReadMore />
        </div>
      </div>
    </article>
  );
}

// Six-column grid: rows of three, with the leftovers widened at the top so no slot stays empty
function cardSpan(i, total) {
  if (total === 1) return "md:col-span-6";
  const wide = [0, 4, 2][total % 3];
  const tablet = total % 2 && i === total - 1 ? "md:col-span-6" : "md:col-span-3";
  return `${tablet} ${i < wide ? "lg:col-span-3" : "lg:col-span-2"}`;
}

function BlogGrid() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = posts.filter((p) => (activeCategory === "All" || p.category === activeCategory) && matches(p, search));
  const [featured, ...others] = filtered;
  const rest = others.slice(0, visible);

  const reset = () => { setSearch(""); setActiveCategory("All"); setVisible(PAGE_SIZE); };

  return (
    <section id="articles" className="scroll-mt-20 px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Rise className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-16">
          <h2 className="ac-h2">Articles worth your reading time</h2>
          <label className="relative block">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-[#48523A]" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setVisible(PAGE_SIZE); }}
              placeholder="Search articles"
              className="ac-field w-full py-4.5 pl-15 pr-6 font-semibold text-[#14170F] placeholder:text-[#56604A]"
            />
          </label>
        </Rise>

        <Rise delay={0.05} className="mt-10">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-3 sm:gap-4">
            {["All", ...categories].map((cat) => {
              const active = activeCategory === cat;
              return (
                <button key={cat} type="button" aria-pressed={active}
                  onClick={() => { setActiveCategory(cat); setVisible(PAGE_SIZE); }}
                  className={`ac-clay ac-chip ac-btn ${active ? "ac-ink" : ""} inline-flex items-center gap-3 px-5 py-3 text-[15px] font-bold sm:px-6`}>
                  {cat} <span className={active ? "text-[#B7F63B]" : "text-[#4F7A00]"}>{countIn(cat)}</span>
                </button>
              );
            })}
          </div>
          <div role="group" aria-label="Popular topics" className="mt-6 flex flex-wrap items-center gap-x-1 gap-y-1 text-[15px]">
            <span className="mr-2 font-bold">Popular topics:</span>
            {topics.map((t) => {
              const active = search === t;
              return (
                <button key={t} type="button" aria-pressed={active}
                  onClick={() => { setSearch(active ? "" : t); setActiveCategory("All"); setVisible(PAGE_SIZE); }}
                  className={`rounded-full px-3 py-2 font-semibold underline-offset-4 hover:underline ${active ? "bg-[#14170F] text-white" : "text-[#48523A]"}`}>
                  {t}
                </button>
              );
            })}
          </div>
        </Rise>

        <p role="status" className="sr-only">{filtered.length} {filtered.length === 1 ? "article" : "articles"} found</p>

        {featured ? (
          <div className="mt-12 grid gap-7 md:grid-cols-6">
            <Rise key={featured.slug} className="md:col-span-6"><FeaturedPost post={featured} /></Rise>
            {rest.map((post, i) => {
              const span = cardSpan(i, rest.length);
              return (
                <Rise key={post.slug} delay={(i % 3) * 0.08} className={span}>
                  <BlogCard post={post} wide={!span.includes("lg:col-span-2")} />
                </Rise>
              );
            })}
          </div>
        ) : (
          <div className="ac-well mt-12 flex flex-col items-center px-6 py-20 text-center">
            <span className="ac-clay ac-ball ac-butter mb-8 flex h-20 w-20 items-center justify-center">
              <SearchX className="h-9 w-9" aria-hidden="true" />
            </span>
            <p className="max-w-full break-words text-2xl font-black tracking-tight">
              No articles found{search.trim() ? ` for "${search.trim()}"` : ""}
            </p>
            <button type="button" onClick={reset} className="ac-clay ac-chip ac-btn ac-lime mt-8 px-8 py-4 font-bold">Show all articles</button>
          </div>
        )}

        {others.length > visible && (
          <div className="mt-14 text-center">
            <button type="button" onClick={() => setVisible((v) => v + 3)} className="ac-clay ac-chip ac-btn ac-lime px-10 py-5 font-bold">Load More</button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Stats ── */
function StatsBanner() {
  // Counted from the posts themselves, so they change whenever a post is added
  const { articles, categories: categoryCount, authors, minutes } = blogStats;
  const stats = [
    { value: articles, label: articles === 1 ? "Article Published" : "Articles Published", tone: "ac-lime" },
    { value: minutes, label: minutes === 1 ? "Minute of Reading" : "Minutes of Reading", tone: "" },
    { value: categoryCount, label: categoryCount === 1 ? "Tech Category" : "Tech Categories", tone: "ac-butter" },
    { value: authors, label: authors === 1 ? "Expert Author" : "Expert Authors", tone: "ac-mint" },
  ];
  return (
    <section aria-label="Blog in numbers" className="px-3 py-10 sm:px-6">
      <Rise className="mx-auto max-w-7xl">
        <dl className="ac-well grid grid-cols-2 gap-4 p-4 sm:gap-6 sm:p-8 lg:grid-cols-4">
          {stats.map(({ value, label, tone }) => (
            <div key={label} className={`ac-clay ac-stat ${tone} flex flex-col-reverse justify-end px-5 py-7 sm:px-8 sm:py-9`}>
              <dt className="mt-2 text-sm font-bold text-[#3A4330] sm:text-base">{label}</dt>
              <dd className="text-4xl font-black tracking-tight sm:text-5xl xl:text-6xl">{value}</dd>
            </div>
          ))}
        </dl>
      </Rise>
    </section>
  );
}

/* ── Main Page ── */
export default function Blog() {
  return (
    <div className="font-sans antialiased" style={{ fontFamily: "'Syne', sans-serif" }}>
      <ClayStyles />
      <BlogHero />
      <div className="ac-root">
        <Ticker />
        <BlogGrid />
        <StatsBanner />
        <Newsletter />
      </div>
    </div>
  );
}
