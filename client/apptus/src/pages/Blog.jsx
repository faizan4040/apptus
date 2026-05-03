import { useState, useEffect, useRef } from "react";

/* ── Reveal animation hook ── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const [ref, vis] = useInView();
  const translate =
    dir === "left" ? "translateX(-50px)"
    : dir === "right" ? "translateX(50px)"
    : "translateY(36px)";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : translate,
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Blog Data ── */
const blogData = [
  {
    title: "Python Development in the AI Era",
    date: "3 December 2025",
    read: "10 min Read",
    category: "Artificial Intelligence",
    author: "Admin",
    tag: "AI",
    img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    short:
      "Python development has transformed from a general-purpose programming language into a strategic business enabler, powering everything from automation pipelines to large language model integrations.",
  },
  {
    title: "Google RCS Messaging: The Future of Business Communication",
    date: "3 December 2025",
    read: "12 min Read",
    category: "Technology",
    author: "Admin",
    tag: "Tech",
    img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80",
    short:
      "Businesses are now shifting toward more interactive, intelligent, and branded communication channels. RCS unlocks rich media, read receipts, and verified sender identity at scale.",
  },
  {
    title: "React vs CMS for SEO: What Actually Wins?",
    date: "18 September 2025",
    read: "10 min Read",
    category: "SEO",
    author: "Admin",
    tag: "SEO",
    img: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&q=80",
    short:
      "Having a website that looks great but ranks poorly is a real problem. We break down when React wins over traditional CMS platforms and when it doesn't for search engine performance.",
  },
  {
    title: "How Next.js Powers Modern Web Applications",
    date: "15 September 2025",
    read: "12 min Read",
    category: "Web Development",
    author: "Admin",
    tag: "Dev",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    short:
      "Businesses need more than just a good-looking website — they need a platform that is fast, scalable, and intelligent. Next.js delivers on all three with SSR, ISR, and edge-ready deployments.",
  },
  {
    title: "Building Scalable SaaS with Microservices",
    date: "10 August 2025",
    read: "9 min Read",
    category: "Web Development",
    author: "Admin",
    tag: "Dev",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    short:
      "Microservice architecture gives SaaS products the flexibility to scale individual components independently, reducing downtime and accelerating feature delivery cycles significantly.",
  },
  {
    title: "Generative AI in Enterprise: Real Use Cases",
    date: "5 July 2025",
    read: "14 min Read",
    category: "Artificial Intelligence",
    author: "Admin",
    tag: "AI",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    short:
      "From automated document processing to intelligent customer support, generative AI is no longer experimental. Here are five enterprise deployments delivering measurable ROI right now.",
  },
];

const categories = ["All", "Artificial Intelligence", "Technology", "SEO", "Web Development"];

/* ── Featured Hero Post ── */
function FeaturedPost({ post }) {
  return (
    <Reveal dir="up">
      <div className="group relative overflow-hidden rounded-3xl border-2 border-black/10 hover:border-[#b5f23d] transition-all duration-500 cursor-pointer bg-white">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative overflow-hidden h-64 md:h-auto">
            <img
              src={post.img}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/30 to-transparent" />
            <span className="absolute top-5 left-5 bg-[#b5f23d] text-black text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
              Featured
            </span>
          </div>
          {/* Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-black uppercase tracking-widest text-[#b5f23d] bg-black px-3 py-1 rounded-full">
                {post.tag}
              </span>
              <span className="text-xs text-gray-400 font-medium">{post.category}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-black leading-tight mb-4 group-hover:text-[#b5f23d] transition-colors duration-300">
              {post.title}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">{post.short}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <span className="text-[#b5f23d] text-xs font-black">A</span>
                </div>
                <div>
                  <p className="text-xs font-black text-black uppercase tracking-wide">{post.author}</p>
                  <p className="text-xs text-gray-400">{post.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-black group-hover:text-[#b5f23d] transition-colors">
                {post.read}
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Blog Card ── */
function BlogCard({ post, i }) {
  return (
    <Reveal dir="up" delay={i * 0.08}>
      <div className="group bg-white border-2 border-black/10 hover:border-[#b5f23d] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer h-full flex flex-col">
        {/* Image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={post.img}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
          <span className="absolute top-4 left-4 bg-[#b5f23d] text-black text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            {post.tag}
          </span>
        </div>
        {/* Body */}
        <div className="p-6 flex flex-col flex-1">
          <p className="text-xs text-gray-400 font-medium mb-3 flex items-center gap-2">
            <span>{post.date}</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>{post.read}</span>
          </p>
          <h3 className="text-base font-black text-black leading-snug mb-3 group-hover:text-[#b5f23d] transition-colors duration-300 flex-1">
            {post.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-5">{post.short}</p>
          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black/5 group-hover:border-[#b5f23d]/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                <span className="text-[#b5f23d] text-[9px] font-black">A</span>
              </div>
              <span className="text-xs font-bold text-black uppercase tracking-wide">{post.author}</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-black text-black group-hover:text-[#b5f23d] transition-colors">
              Read
              <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M7 17L17 7M7 7h10v10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Sidebar ── */
function Sidebar({ search, setSearch, activeCategory, setActiveCategory }) {
  const recentPosts = blogData.slice(0, 3);
  const allCategories = [
    { name: "All", count: blogData.length },
    { name: "Artificial Intelligence", count: blogData.filter(b => b.category === "Artificial Intelligence").length },
    { name: "Technology", count: blogData.filter(b => b.category === "Technology").length },
    { name: "SEO", count: blogData.filter(b => b.category === "SEO").length },
    { name: "Web Development", count: blogData.filter(b => b.category === "Web Development").length },
  ];
  return (
    <div className="space-y-6">

      {/* Search */}
      <Reveal dir="right">
        <div className="bg-white border-2 border-black/10 rounded-2xl p-6">
          <h4 className="font-black text-black text-sm uppercase tracking-widest mb-4">Search</h4>
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#f5f5f0] border-2 border-transparent focus:border-[#b5f23d] rounded-xl px-4 py-3 pr-10 text-sm font-medium text-black placeholder-gray-400 outline-none transition-all duration-200"
            />
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </Reveal>

      {/* Categories */}
      <Reveal dir="right" delay={0.1}>
        <div className="bg-white border-2 border-black/10 rounded-2xl p-6">
          <h4 className="font-black text-black text-sm uppercase tracking-widest mb-5">Categories</h4>
          <ul className="space-y-2">
            {allCategories.map((cat, i) => (
              <li key={i}>
                <button
                  onClick={() => setActiveCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    activeCategory === cat.name
                      ? "bg-[#b5f23d] text-black"
                      : "hover:bg-[#f5f5f0] text-gray-600 hover:text-black"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-black ${
                    activeCategory === cat.name ? "bg-black text-[#b5f23d]" : "bg-black/10 text-gray-500"
                  }`}>
                    {cat.count}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Recent Posts */}
      <Reveal dir="right" delay={0.2}>
        <div className="bg-white border-2 border-black/10 rounded-2xl p-6">
          <h4 className="font-black text-black text-sm uppercase tracking-widest mb-5">Recent Posts</h4>
          <div className="space-y-4">
            {recentPosts.map((post, i) => (
              <div key={i} className="group flex gap-3 cursor-pointer">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-black leading-snug line-clamp-2 group-hover:text-[#b5f23d] transition-colors duration-200">{post.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{post.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Tags */}
      <Reveal dir="right" delay={0.3}>
        <div className="bg-white border-2 border-black/10 rounded-2xl p-6">
          <h4 className="font-black text-black text-sm uppercase tracking-widest mb-5">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {["AI", "Python", "React", "Next.js", "SEO", "SaaS", "GenAI", "RCS", "Cloud", "Dev"].map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-[#f5f5f0] hover:bg-[#b5f23d] text-black text-xs font-black uppercase tracking-wide rounded-lg cursor-pointer transition-all duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* CTA Card */}
      <Reveal dir="right" delay={0.4}>
        <div className="bg-black rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full border-4 border-[#b5f23d]/20"></div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full border-4 border-[#b5f23d]/10"></div>
          <div className="relative z-10">
            <div className="w-10 h-10 bg-[#b5f23d] rounded-xl flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h4 className="text-white font-black text-base mb-2">Get AI Updates</h4>
            <p className="text-white/50 text-xs leading-relaxed mb-4">Stay ahead with weekly insights on AI, tech, and digital growth.</p>
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-white/10 border border-white/20 focus:border-[#b5f23d] rounded-xl px-3 py-2.5 text-sm text-white placeholder-white/30 outline-none mb-3 transition-colors duration-200"
            />
            <button className="w-full bg-[#b5f23d] hover:bg-white text-black font-black text-xs uppercase tracking-widest py-2.5 rounded-xl transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </Reveal>

    </div>
  );
}

/* ── Ticker ── */
function Ticker() {
  const items = ["Latest Blogs", "AI Insights", "Tech News", "Web Development", "SEO Tips", "GenAI Updates", "Digital Growth"];
  const repeated = [...items, ...items];
  return (
    <div className="overflow-hidden bg-[#b5f23d] py-3 border-y-2 border-black">
      <div className="flex gap-0 whitespace-nowrap" style={{ animation: "ticker 25s linear infinite", width: "max-content" }}>
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-4 text-black font-black text-sm uppercase tracking-widest px-8">
            {item}
            <span className="text-lg">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

/* ── Hero Banner ── */
function BlogHero() {
  return (
    <section className="relative min-h-[60vh] bg-black overflow-hidden flex items-center">
      {/* BG */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600&q=80"
          alt="blog"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/90 to-black/60" />
      </div>

      {/* Spinning badge */}
      <div className="absolute top-24 right-8 md:right-24 w-28 h-28 md:w-32 md:h-32">
        <svg viewBox="0 0 120 120" className="w-full h-full" style={{ animation: "spin 18s linear infinite" }}>
          <defs><path id="cb" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
          <text fontSize="10.5" fill="#b5f23d" fontWeight="bold" letterSpacing="3">
            <textPath href="#cb">KODAVVY BLOG · INSIGHTS · NEWS ·</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-7 h-7 text-[#b5f23d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
          </svg>
        </div>
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <Reveal dir="up">
          <p className="text-[#b5f23d] font-black text-xs uppercase tracking-[0.3em] mb-5">Latest News & Blogs</p>
        </Reveal>
        <Reveal dir="up" delay={0.1}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] mb-6">
            Get Our Latest
            <span className="block mt-3">
              <span className="text-black bg-[#b5f23d] px-4 py-1 rounded-[70px] inline-block">Insights</span>
              <span className="ml-4">& News</span>
            </span>
          </h1>
        </Reveal>
        <Reveal dir="up" delay={0.2}>
          <p className="text-white/50 text-base max-w-lg leading-relaxed mb-10">
            Stay ahead in the tech world with kodavvy's expert insights on AI, web development, digital strategy, and industry trends that drive real growth.
          </p>
        </Reveal>
        <Reveal dir="up" delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="group inline-flex items-center gap-3 px-8 py-4 bg-[#b5f23d] text-black font-black text-sm uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300">
              Explore Articles
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
              </svg>
            </button>
            <button className="inline-flex items-center px-8 py-4 border-2 border-white/30 hover:border-[#b5f23d] text-white font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300">
              Subscribe
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Category Filter Bar ── */
function CategoryBar({ active, setActive }) {
  return (
    <div className="flex flex-wrap gap-3 mb-10">
      {categories.map((cat, i) => (
        <button
          key={i}
          onClick={() => setActive(cat)}
          className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all duration-200 ${
            active === cat
              ? "bg-[#b5f23d] text-black border-[#b5f23d]"
              : "bg-white text-black border-black/10 hover:border-[#b5f23d]"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

/* ── Main Blog Grid + Sidebar ── */
function BlogGrid() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visible, setVisible] = useState(3);

  const filtered = blogData.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || b.category === activeCategory;
    return matchSearch && matchCat;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1, visible + 1);

  return (
    <section className="bg-[#f5f5f0] py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_340px] gap-12">

        {/* LEFT — Main Content */}
        <div>
          {/* Category bar */}
          <CategoryBar active={activeCategory} setActive={(cat) => { setActiveCategory(cat); setVisible(3); }} />

          {/* Featured */}
          {featured && (
            <div className="mb-10">
              <FeaturedPost post={featured} />
            </div>
          )}

          {/* Grid */}
          {rest.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {rest.map((post, i) => (
                <BlogCard key={i} post={post} i={i} />
              ))}
            </div>
          )}

          {/* Empty */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">📭</div>
              <p className="text-gray-500 font-bold">No articles found for "{search}"</p>
            </div>
          )}

          {/* Load More */}
          {visible + 1 < filtered.length && (
            <Reveal dir="up">
              <div className="flex justify-center">
                <button
                  onClick={() => setVisible(v => v + 3)}
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-black text-white font-black text-sm uppercase tracking-widest rounded-full hover:bg-[#b5f23d] hover:text-black transition-all duration-300"
                >
                  Load More Articles
                  <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </Reveal>
          )}

          {/* Pagination */}
          <div className="flex items-center gap-3 mt-10">
            <button className="w-10 h-10 rounded-full bg-[#b5f23d] text-black font-black text-sm flex items-center justify-center">1</button>
            {[2, 3, 4].map(n => (
              <button key={n} className="w-10 h-10 rounded-full bg-white border-2 border-black/10 hover:border-[#b5f23d] text-black font-black text-sm flex items-center justify-center transition-all duration-200">{n}</button>
            ))}
            <button className="w-10 h-10 rounded-full bg-white border-2 border-black/10 hover:border-[#b5f23d] text-black flex items-center justify-center transition-all duration-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        {/* RIGHT — Sidebar */}
        <Sidebar
          search={search}
          setSearch={setSearch}
          activeCategory={activeCategory}
          setActiveCategory={(cat) => { setActiveCategory(cat); setVisible(3); }}
        />
      </div>
    </section>
  );
}

/* ── Stats Banner ── */
function StatsBanner() {
  const stats = [
    { val: "50+", label: "Articles Published" },
    { val: "10K+", label: "Monthly Readers" },
    { val: "6", label: "Tech Categories" },
    { val: "100%", label: "Expert Authors" },
  ];
  return (
    <div className="bg-black py-12 px-6 border-y-2 border-[#b5f23d]/30">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <Reveal key={i} dir="up" delay={i * 0.08}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-[#b5f23d] mb-1">{s.val}</div>
              <div className="text-white/40 text-xs font-bold uppercase tracking-widest">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ── Root Export ── */
export default function Blogs() {
  return (
    <div className="font-sans antialiased bg-[#f5f5f0]">
      <style>
        {/* {`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');
        body, .font-sans { font-family: 'Syne', sans-serif; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `} */}
      </style>
      <BlogHero />
      <Ticker />
      <StatsBanner />
      <BlogGrid />
    </div>
  );
}