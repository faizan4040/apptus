import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownToLine, ArrowUpRight, BookOpen, Check, Copy, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { ClayStyles, Rise } from "../components/Clay";
import { PdfPage, PdfReader } from "../components/PdfBook";
import useSize from "../components/useSize";

// The brochure is public/brochure.pdf. Replace that file and the cover, the page
// previews, the page count and the file size on this page all update by themselves.
const FILE_URL = `${import.meta.env.BASE_URL}brochure.pdf`;
const FILE_NAME = "kodavvy-brochure.pdf";
const EMAIL = "info@kodavvy.com";
const WHATSAPP = "916375380848";

async function loadBrochure() {
  const response = await fetch(FILE_URL, { cache: "no-cache" });
  const data = response.ok ? new Uint8Array(await response.arrayBuffer()) : new Uint8Array();
  // A missing file can come back as the site's HTML with status 200, so check the PDF signature
  if (String.fromCharCode(...data.slice(0, 4)) !== "%PDF") return { status: "missing" };
  const bytes = data.length;
  try {
    const [pdfjs, worker] = await Promise.all([
      import("pdfjs-dist/legacy/build/pdf.min.mjs"),
      import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url"),
    ]);
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    const doc = await pdfjs.getDocument({ data }).promise;
    const { width, height } = (await doc.getPage(1)).getViewport({ scale: 1 });
    return { status: "ready", bytes, doc, ratio: width / height };
  } catch (error) {
    console.error(error);
    return { status: "ready", bytes, doc: null, ratio: 210 / 297 }; // download still works without previews
  }
}

function useBrochure() {
  const [brochure, setBrochure] = useState({ status: "loading", doc: null, ratio: 210 / 297 });
  useEffect(() => {
    let left = false;
    let doc;
    loadBrochure()
      .catch(() => ({ status: "missing" }))
      .then((result) => {
        doc = result.doc;
        if (left) doc?.loadingTask.destroy();
        else setBrochure((current) => ({ ...current, ...result }));
      });
    return () => {
      left = true;
      doc?.loadingTask.destroy();
    };
  }, []);
  return brochure;
}

const readableSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

const button = "ac-clay ac-chip ac-btn inline-flex items-center gap-2 px-4 py-3.5 text-[15px] font-bold sm:gap-3 sm:px-8 sm:text-base md:px-6 xl:px-8";

/* First pages of the brochure, fanned out */
function CoverStack({ brochure }) {
  const [ref, size] = useSize();
  const { doc, ratio } = brochure;
  const count = Math.min(doc?.numPages ?? 3, 3);
  const width = Math.floor(Math.min(size.width * 0.58, size.height * 0.8 * ratio));
  // The cover is last so that it lies on top
  const sheets = [
    { number: 3, move: "translate(34%, 3%) rotate(11deg)" },
    { number: 2, move: "translate(-34%, 3%) rotate(-11deg)" },
    { number: 1, move: "none" },
  ].filter((sheet) => sheet.number <= count);
  return (
    <div ref={ref} className="ac-hero-photo ac-clay ac-lime relative h-full w-full overflow-hidden">
      {width > 0 &&
        sheets.map(({ number, move }) => (
          <div key={number} className="absolute inset-0 m-auto h-fit" style={{ width, transform: move }}>
            <PdfPage
              doc={doc}
              number={number}
              width={width}
              ratio={ratio}
              label={number === 1 ? "Brochure cover" : undefined}
              className="rounded-xl shadow-[0_18px_34px_-10px_rgba(20,23,15,0.55)]"
            />
          </div>
        ))}
    </div>
  );
}

function Hero({ brochure, onRead }) {
  const { status, doc, bytes } = brochure;
  const missing = status === "missing";
  return (
    <section className="ac-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <div className="ac-clay ac-hero-panel relative flex w-full flex-col md:flex-row md:items-center">
        <div className="relative z-10 w-full max-w-7xl px-4 pb-4 pt-7 sm:px-8 sm:py-[min(4svh,2rem)] md:w-[58%] md:shrink-0 xl:pl-14">
          <Rise>
            <span className="ac-clay ac-chip ac-sage mb-[min(3svh,1.5rem)] inline-block px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] sm:px-5 sm:text-sm sm:tracking-[0.16em]">
              Company profile
            </span>
            <h1 className="text-[clamp(2.6rem,min(12vw,8svh),4rem)] font-black leading-[1.05] md:text-[clamp(2.5rem,min(4.6vw,9.2svh),5rem)]">
              Download Kodavvy <span className="ac-clay ac-hero-pill ac-lime mt-2">Brochure</span>
            </h1>
          </Rise>
          <Rise delay={0.1}>
            {missing ? (
              <p role="status" className="mt-[min(2.5svh,1.25rem)] max-w-lg text-base leading-relaxed text-[#48523A] xl:[@media(min-height:760px)]:text-lg">
                The brochure can’t be opened right now. Write to us and we’ll send you a copy.
              </p>
            ) : (
              <p className="mt-[min(2.5svh,1.25rem)] max-w-lg text-base leading-relaxed text-[#48523A] xl:[@media(min-height:760px)]:text-lg">
                Our services, how we run a project, and the work we have done, in one PDF. No sign-up needed.
              </p>
            )}
            <div className="mt-[min(3.5svh,1.75rem)] flex flex-wrap gap-2.5 sm:gap-4">
              {missing ? (
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Please send me the Kodavvy brochure")}`} className={`${button} ac-ink`}>
                  Ask for the brochure <Mail className="h-5 w-5 text-[#B7F63B]" aria-hidden="true" />
                </a>
              ) : (
                <>
                  <a href={FILE_URL} download={FILE_NAME} className={`${button} ac-ink`}>
                    Download PDF <ArrowDownToLine className="h-5 w-5 text-[#B7F63B]" aria-hidden="true" />
                  </a>
                  {doc ? (
                    <button type="button" onClick={() => onRead(1)} className={`${button} cursor-pointer`}>
                      Read online <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a href={FILE_URL} target="_blank" rel="noreferrer" className={button}>
                      Read online <ExternalLink className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )}
                </>
              )}
            </div>
            <p className="mt-5 min-h-6 text-sm font-bold text-[#48523A]">
              {bytes && ["PDF", doc && `${doc.numPages} ${doc.numPages === 1 ? "page" : "pages"}`, readableSize(bytes)].filter(Boolean).join(" · ")}
            </p>
          </Rise>
        </div>

        {!missing && (
          <div className="relative mx-4 mb-4 min-h-72 grow md:absolute md:inset-y-4 md:right-4 md:m-0 md:w-[38%] xl:w-[42%]">
            <div className="absolute inset-0">
              <CoverStack brochure={brochure} />
            </div>
          </div>
        )}
        <span aria-hidden="true" className="ac-clay ac-ball ac-butter ac-float absolute bottom-[8%] right-[39%] z-10 hidden h-20 w-20 xl:block" />
      </div>
    </section>
  );
}

function PageCard({ brochure, number, onRead }) {
  const [ref, size] = useSize();
  const { doc, ratio } = brochure;
  return (
    <button
      type="button"
      onClick={() => onRead(number)}
      aria-label={`Read page ${number}`}
      className="ac-clay ac-lift group block w-full cursor-pointer p-2.5 text-left sm:p-4"
    >
      <div ref={ref}>
        <PdfPage doc={doc} number={number} width={size.width} ratio={ratio} className="rounded-2xl" />
      </div>
      <span className="flex items-center justify-between px-1 pt-3 text-sm font-bold sm:text-base">
        Page {number}
        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </button>
  );
}

function CopyLink({ link }) {
  const [state, setState] = useState("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setState("copied");
      setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("failed");
    }
  };
  return (
    <>
      <button type="button" onClick={copy} className={`${button} cursor-pointer`}>
        {state === "copied" ? <Check className="h-5 w-5" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
        <span aria-live="polite">{state === "copied" ? "Link copied" : "Copy link"}</span>
      </button>
      {state === "failed" && (
        <p role="status" className="basis-full break-all text-sm">
          Copy this link: <span className="select-all font-bold">{link}</span>
        </p>
      )}
    </>
  );
}

function Share() {
  const link = new URL(FILE_URL, window.location.origin).href;
  const message = `Kodavvy brochure: ${link}`;
  return (
    <div className="ac-clay ac-mint h-full p-6 sm:p-10">
      <h2 className="text-3xl font-black leading-tight sm:text-4xl">Send it to your team</h2>
      <p className="mt-3 max-w-md leading-relaxed text-[#3A4330]">Share the PDF with whoever else is part of the decision.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className={button}>
          <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
        </a>
        <a href={`mailto:?subject=${encodeURIComponent("Kodavvy brochure")}&body=${encodeURIComponent(message)}`} className={button}>
          <Mail className="h-5 w-5" aria-hidden="true" /> Email
        </a>
        <CopyLink link={link} />
      </div>
    </div>
  );
}

function Talk() {
  return (
    <div className="ac-clay ac-ink h-full p-6 text-[#F5F9EB] sm:p-10">
      <h2 className="text-3xl font-black leading-tight sm:text-4xl">Have a project in mind?</h2>
      <p className="mt-3 max-w-md leading-relaxed text-[#CFE0AE]">Tell us what you want to build and we’ll talk it through.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/contactus" className={`${button} ac-flat ac-lime text-[#14170F]`}>
          Contact us <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </Link>
        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Kodavvy, I read your brochure and would like to discuss a project.")}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-bold underline decoration-[#B7F63B] decoration-2 underline-offset-4"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function Brochure() {
  const brochure = useBrochure();
  const [openPage, setOpenPage] = useState(null);
  const { doc, status, ratio } = brochure;
  return (
    <div className="font-sans antialiased" style={{ fontFamily: "'Syne', sans-serif" }}>
      <ClayStyles />
      <Hero brochure={brochure} onRead={setOpenPage} />

      <div className="ac-root">
        <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-8 sm:py-24 md:space-y-24">
          {doc && (
            <section aria-labelledby="look-inside">
              <h2 id="look-inside" className="ac-h2">Look inside</h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#48523A] sm:text-lg">Pick any page to start reading there.</p>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
                {Array.from({ length: doc.numPages }, (_, i) => (
                  <PageCard key={i} brochure={brochure} number={i + 1} onRead={setOpenPage} />
                ))}
              </div>
            </section>
          )}
          <section aria-label="Share and contact" className={`grid gap-6 lg:gap-8 ${status === "missing" ? "" : "lg:grid-cols-2"}`}>
            {status !== "missing" && <Share />}
            <Talk />
          </section>
        </div>
      </div>

      {openPage && doc && (
        <PdfReader doc={doc} ratio={ratio} startAt={openPage} onClose={() => setOpenPage(null)} fileUrl={FILE_URL} fileName={FILE_NAME} />
      )}
    </div>
  );
}
