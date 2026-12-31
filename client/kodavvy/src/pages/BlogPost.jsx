import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import BannerMedia from "../components/BannerMedia";
import { ClayStyles, Rise } from "../components/Clay";
import { BlogCard, Newsletter, PostMeta } from "../components/BlogParts";
import { findPost, relatedPosts, toneOf } from "../data/blogs";

const plainText = (node) =>
  typeof node === "string" ? node : Array.isArray(node) ? node.map(plainText).join("") : node?.props ? plainText(node.props.children) : "";
const toId = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

/* ── How each Markdown element looks ── */
const markdownParts = {
  h1: ({ children }) => <h2 className="mb-4 mt-12 text-3xl font-black leading-tight tracking-tight">{children}</h2>,
  h2: ({ children }) => (
    <h2 id={toId(plainText(children))} className="mb-4 mt-12 scroll-mt-28 text-balance text-2xl font-black leading-tight tracking-tight sm:text-3xl">{children}</h2>
  ),
  h3: ({ children }) => <h3 className="mb-3 mt-9 text-xl font-black tracking-tight">{children}</h3>,
  p: ({ children }) => <p className="my-5">{children}</p>,
  ul: ({ children }) => <ul className="my-6 list-disc space-y-3 pl-6 marker:text-[#4F7A00]">{children}</ul>,
  ol: ({ children }) => <ol className="my-6 list-decimal space-y-3 pl-6 marker:font-bold marker:text-[#4F7A00]">{children}</ol>,
  li: ({ children }) => <li className="pl-1.5">{children}</li>,
  strong: ({ children }) => <strong className="font-bold text-[#14170F]">{children}</strong>,
  blockquote: ({ children }) => <blockquote className="ac-well my-8 px-7 py-3 font-semibold">{children}</blockquote>,
  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} loading="lazy" className="my-8 w-full rounded-[24px]" />,
  pre: ({ children }) => <pre className="my-7 overflow-x-auto rounded-[24px] bg-[#20271A] p-6 text-sm leading-relaxed text-[#E4ECD4] [&_code]:bg-transparent [&_code]:p-0">{children}</pre>,
  code: ({ children }) => <code className="rounded-md bg-[#DAE4C6] px-1.5 py-0.5 font-mono text-[.88em]">{children}</code>,
  a: ({ href = "", children }) => {
    const look = "font-bold underline decoration-[#4F7A00] decoration-2 underline-offset-4 hover:text-[#4F7A00]";
    if (href.startsWith("/")) return <Link to={href} className={look}>{children}</Link>;
    return <a href={href} className={look} {...(/^https?:/.test(href) && { target: "_blank", rel: "noreferrer" })}>{children}</a>;
  },
};

function BackLink() {
  return (
    <Link to="/blogs" className="ac-clay ac-chip ac-btn inline-flex items-center gap-2.5 px-5 py-3 text-sm font-bold">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
    </Link>
  );
}

function PostHeader({ post }) {
  return (
    <header className="ac-hero px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <div className="ac-clay ac-hero-panel mx-auto grid gap-7 p-4 lg:min-h-[min(calc(100svh-11rem),600px)] lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="flex flex-col px-2 pt-3 sm:px-6 sm:pt-6 lg:py-8 lg:pl-12">
          <div><BackLink /></div>
          <div className="mt-9 lg:my-auto lg:py-8">
            <span className={`ac-clay ac-chip ${toneOf(post.category)} inline-block px-5 py-2.5 text-sm font-bold`}>{post.category}</span>
            <h1 className="mt-6 text-balance text-[clamp(2.1rem,min(5vw,8.5svh),4.25rem)] font-black leading-[1.06] tracking-tight">{post.title}</h1>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 lg:mt-0">
            <span className="text-sm font-bold">By {post.author}</span>
            <PostMeta post={post} />
          </div>
        </div>
        <BannerMedia image={post.img} video={post.video} className="h-60 w-full sm:h-96 lg:h-full lg:min-h-0" />
      </div>
    </header>
  );
}

function PostNotFound() {
  return (
    <div className="font-sans antialiased" style={{ fontFamily: "'Syne', sans-serif" }}>
      <ClayStyles />
      <div className="ac-hero flex min-h-[80svh] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
        <div className="ac-clay ac-hero-panel flex w-full flex-col items-center justify-center px-6 py-16 text-center">
          <h1 className="ac-h2">This article doesn't exist</h1>
          <p className="mb-9 mt-5 max-w-md text-[#3A4330] md:text-lg">The link may be old or mistyped. You can find every article on the blog page.</p>
          <BackLink />
        </div>
      </div>
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = findPost(slug);

  useEffect(() => {
    const before = document.title;
    document.title = post ? `${post.title} | Kodavvy` : "Article not found | Kodavvy";
    return () => { document.title = before; };
  }, [post]);

  if (!post) return <PostNotFound />;

  const headings = [...post.body.replace(/```[\s\S]*?```/g, "").matchAll(/^## +(.+)$/gm)].map(([, h]) => h.replace(/[*`]/g, "").trim());
  const related = relatedPosts(post);

  return (
    <div className="font-sans antialiased" style={{ fontFamily: "'Syne', sans-serif" }}>
      <ClayStyles />
      <meta name="description" content={post.short} />
      <article>
        <PostHeader post={post} />
        <div className="ac-root px-3 pt-10 sm:px-6 md:pt-16">
          <div className={`mx-auto grid max-w-7xl items-start gap-10 ${headings.length > 1 ? "lg:grid-cols-[280px_minmax(0,1fr)]" : ""}`}>
            {headings.length > 1 && (
              <nav aria-label="On this page" className="sticky top-28 hidden lg:block">
                <p className="mb-4 font-black">On this page</p>
                <ul className="space-y-1 text-[15px] font-semibold text-[#48523A]">
                  {headings.map((h) => (
                    <li key={h}><a href={`#${toId(h)}`} className="block py-1.5 leading-snug underline-offset-4 hover:text-[#14170F] hover:underline">{h}</a></li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="ac-clay px-6 py-9 sm:px-12 sm:py-14">
              <div className="mx-auto max-w-[68ch] break-words text-[17px] leading-[1.75] text-[#2E3626] md:text-lg md:leading-[1.75]">
                {post.short && <p className="mb-8 text-xl font-bold leading-relaxed text-[#14170F] sm:text-2xl sm:leading-relaxed">{post.short}</p>}
                <Markdown components={markdownParts}>{post.body}</Markdown>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="ac-root pt-20 md:pt-28">
        {related.length > 0 && (
          <section aria-labelledby="more-articles" className="px-5 pb-12 sm:px-6">
            <div className="mx-auto max-w-7xl">
              <h2 id="more-articles" className="ac-h2">Keep reading</h2>
              <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => <Rise key={p.slug} delay={i * 0.08}><BlogCard post={p} /></Rise>)}
              </div>
            </div>
          </section>
        )}
        <Newsletter />
      </div>
    </div>
  );
}
