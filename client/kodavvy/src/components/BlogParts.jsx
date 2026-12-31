import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Mail } from "lucide-react";
import { Rise } from "./Clay";
import { toneOf } from "../data/blogs";

/* ── Pieces shared by the blog list and the article page ── */
export function PostMeta({ post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[#48523A]">
      {post.date && <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />{post.date}</span>}
      <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" aria-hidden="true" />{post.read}</span>
    </p>
  );
}

// The title link stretches over the nearest `relative` parent, so the whole card is clickable
export function PostLink({ post }) {
  return <Link to={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:z-10 after:content-['']">{post.title}</Link>;
}

export function ReadMore() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-bold">
      Read article <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
    </span>
  );
}

export function BlogCard({ post, wide }) {
  return (
    <article className="ac-clay ac-lift relative flex h-full flex-col p-4">
      <div className="relative">
        <img src={post.img} alt="" loading="lazy" className={`w-full rounded-[24px] object-cover ${wide ? "h-60 lg:h-80" : "h-60"}`} />
        <span className={`ac-clay ac-chip ac-flat ${toneOf(post.category)} absolute bottom-4 left-4 px-4 py-2 text-sm font-bold`}>{post.category}</span>
      </div>
      <div className="flex grow flex-col px-3 pb-4 pt-6 sm:px-4">
        <h3 className={`text-balance font-black leading-tight tracking-tight ${wide ? "text-2xl lg:text-3xl" : "text-2xl"}`}><PostLink post={post} /></h3>
        <p className="mb-6 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#3A4330]">{post.short}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4"><PostMeta post={post} /><ReadMore /></div>
      </div>
    </article>
  );
}

/* ── Newsletter ── */
// There is no newsletter backend yet, so Subscribe opens a ready-to-send email to the team.
const SUBSCRIBE_LINK = `mailto:info@kodavvy.com?subject=${encodeURIComponent("Subscribe me to AI updates")}&body=${encodeURIComponent("Hi Kodavvy team, please add me to your weekly updates.")}`;

export function Newsletter() {
  return (
    <section id="newsletter" className="scroll-mt-24 px-3 pb-20 pt-10 sm:px-6 md:pb-28">
      <Rise className="mx-auto max-w-7xl">
        <div className="ac-clay ac-ink relative grid items-center gap-10 overflow-hidden px-7 py-12 sm:p-14 lg:grid-cols-[1.4fr_1fr] lg:p-20">
          <div>
            <h2 className="ac-h2">Get AI Updates</h2>
            <p className="mt-6 max-w-[46ch] leading-relaxed text-[#C9D3B9] md:text-lg">
              Stay ahead with weekly insights on AI, tech, and digital growth.
            </p>
            <a href={SUBSCRIBE_LINK} className="ac-clay ac-chip ac-flat ac-btn ac-lime mt-9 inline-flex items-center gap-3 px-9 py-5 text-lg font-bold text-[#14170F]">
              Subscribe by email <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <div aria-hidden="true" className="relative mx-auto hidden h-64 w-72 lg:block">
            <span className="ac-clay ac-ball ac-flat ac-lime ac-float absolute left-8 top-4 flex h-52 w-52 items-center justify-center text-[#14170F]">
              <Mail className="h-24 w-24" strokeWidth={1.75} />
            </span>
            <span className="ac-clay ac-ball ac-flat ac-butter ac-float absolute bottom-0 right-0 h-24 w-24" style={{ animationDelay: "-2.5s" }} />
            <span className="ac-clay ac-ball ac-flat ac-mint ac-float absolute right-4 top-0 h-12 w-12" style={{ animationDelay: "-1.2s" }} />
          </div>
        </div>
      </Rise>
    </section>
  );
}
