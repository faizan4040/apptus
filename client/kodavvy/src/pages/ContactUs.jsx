import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ClayStyles } from "../components/Clay";
import hireuiux from "../assets/images/hireuiux.png";

/* Palette: bg #080908 | lime #B7F63B | white #FFFFFF | grey #A3A3A3 | surface #1A1D18 */

// ---- Yahan apni details badlo ----
const EMAILS = ["info@kodavvy.com", "sales@kodavvy.com"];
const PHONES = ["+91-6375380848", "+91-8504061727"];
const ADDRESS = [
  "1/111 van vihar edgah,",
  "Housing board Delhi by Road,",
  "Jaipur Rajasthan,",
  "Jagatpura, Jaipur, Rajasthan 302002",
];
const ABOUT_LINK = "/about"; // About page ka route
// Agar backend hai to endpoint daalo (POST JSON). Khali chhodoge to form email app (mailto) kholega.
const CONTACT_ENDPOINT = "";

const telHref = (p) => `tel:${p.replace(/[^+\d]/g, "")}`;
const whatsappHref = `https://wa.me/${PHONES[0].replace(/\D/g, "")}?text=${encodeURIComponent("Hi kodavvy, I'd like to discuss a project.")}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS.join(" "))}`;

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONS = {
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  arrow: "M7 17 17 7M8 7h9v9",
};

const initial = { name: "", email: "", phone: "", message: "", updates: false, terms: false };

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = "Enter a 10-digit Indian mobile number.";
  if (v.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  if (!v.terms) e.terms = "Please accept the Terms & Conditions.";
  return e;
};

async function sendMessage(v) {
  if (CONTACT_ENDPOINT) {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(v),
    });
    if (!res.ok) throw new Error("Request failed");
    return "sent";
  }
  const body = `Name: ${v.name}\nEmail: ${v.email}\nPhone: +91 ${v.phone}\n\n${v.message}`;
  window.location.href = `mailto:${EMAILS[0]}?subject=${encodeURIComponent("Project enquiry from " + v.name)}&body=${encodeURIComponent(body)}`;
  return "mailto";
}

const steps = [
  ["Send your message", "Share a few lines about your idea, goals and timeline."],
  ["We get in touch", "Our team reviews it and reaches out by call, WhatsApp or email."],
  ["Get a clear plan", "You receive a scope, timeline and quote to decide on."],
];

const ContactUs = () => {
  // Another page can send a ready message: <Link to="/contactus" state={{ message }}>
  const prefill = useLocation().state?.message || "";
  const [values, setValues] = useState({ ...initial, message: prefill });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [mode, setMode] = useState("sent");

  useEffect(() => {
    if (!prefill) return;
    const frame = requestAnimationFrame(() => document.getElementById("contact-form")?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [prefill]);

  const set = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Error dikh raha hai to type karte hi live check ho jaye
    if (errors[field]) setErrors((prev) => {
      const e = validate(next)[field];
      const copy = { ...prev };
      if (e) copy[field] = e; else delete copy[field];
      return copy;
    });
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      setMode(await sendMessage(values));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => { setValues(initial); setErrors({}); setStatus("idle"); };

  const field = (id, label, props) => (
    <div>
      <label htmlFor={`f-${id}`} className="block text-sm text-[#A3A3A3] mb-1.5">{label}</label>
      {id === "message" ? (
        <textarea id={`f-${id}`} rows="3" {...props} className="field" />
      ) : (
        <input id={`f-${id}`} {...props} className="field" />
      )}
      {errors[id] && <p id={`e-${id}`} role="alert" className="mt-1 text-sm text-[#ff8f7f]">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="w-full bg-[#080908] text-white overflow-x-hidden">
      {/* ============ INTRO (same one-screen frame as the other pages) ============ */}
      <section className="light ac-hero flex lg:min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26" style={{ background: "#080908" }}>
        <ClayStyles />
        <div className="ac-clay ac-hero-panel flex w-full min-w-0 items-center">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-8 sm:px-8 md:grid-cols-2 md:gap-10 md:px-12 lg:py-5">
            <div>
              <span className="ac-chip ac-ink inline-block bg-[#20271A] px-4 py-2 text-sm font-bold">
                Get in Touch Today
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] sm:text-4xl xl:text-5xl">
                <span className="relative z-10">Let&apos;s discuss how kodavvy can</span>{" "}
                <span className="ac-clay ac-hero-pill ac-lime">transform</span> your business.
              </h1>
              <p className="mt-5 max-w-xl leading-relaxed text-[#4c5442] lg:text-lg">
                We&apos;re here to help you bring your ideas to life. Whether you need custom software,
                mobile apps, web design or digital marketing, our team is ready to assist you.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <a href="#contact-form" className="ac-clay ac-lime ac-btn inline-flex items-center gap-2 px-6 py-3 font-bold" style={{ borderRadius: 9999 }}>
                  Send a message <Icon d={ICONS.arrow} />
                </a>
                <a href={ABOUT_LINK} className="ac-clay ac-btn px-6 py-3 font-semibold" style={{ borderRadius: 9999 }}>
                  About kodavvy
                </a>
              </div>
            </div>

            <img src={hireuiux} alt="kodavvy team ready to help" className="mx-auto h-auto max-h-56 w-auto max-w-full object-contain md:max-h-[min(56svh,460px)]" />
          </div>
        </div>
      </section>

      {/* ============ CONTACT (black) ============ */}
      <section id="contact-form" className="relative flex items-center overflow-hidden pb-12 pt-24 lg:min-h-[min(100svh,820px)] lg:pb-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#B7F63B]/10 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10">
          {/* Left: info. Both columns stretch, so their bottoms line up */}
          <div className="flex min-w-0 flex-col">
            <h2 className="text-3xl font-extrabold leading-tight xl:text-4xl">
              Let&apos;s build something great together
            </h2>
            <p className="mt-3 max-w-md text-[#A3A3A3]">
              Reach out anytime. Our team is always ready to turn your ideas into powerful
              digital solutions.
            </p>

            <div className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
              <div className="clay flex min-w-0 flex-col rounded-3xl p-5">
                <div className="mb-3 flex items-center gap-3">
                  <span className="clay-lime grid h-10 w-10 shrink-0 place-items-center rounded-full"><Icon d={ICONS.mail} /></span>
                  <h3 className="text-sm text-[#A3A3A3]">Our email</h3>
                </div>
                {EMAILS.map((m) => (
                  <a key={m} href={`mailto:${m}`} className="block py-0.5 font-semibold hover:text-[#B7F63B] transition-colors">{m}</a>
                ))}
              </div>

              <div className="clay flex min-w-0 flex-col rounded-3xl p-5">
                <div className="mb-3 flex items-center gap-3">
                  <span className="clay-lime grid h-10 w-10 shrink-0 place-items-center rounded-full"><Icon d={ICONS.phone} /></span>
                  <h3 className="text-sm text-[#A3A3A3]">24×7 support</h3>
                </div>
                {PHONES.map((p) => (
                  <a key={p} href={telHref(p)} className="block py-0.5 font-semibold hover:text-[#B7F63B] transition-colors">{p}</a>
                ))}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="clay-lime mt-3 inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold btn-press">
                  Chat on WhatsApp <Icon d={ICONS.arrow} />
                </a>
              </div>

              <div className="clay flex min-w-0 items-center gap-4 rounded-3xl p-5 sm:col-span-2">
                <span className="clay-lime grid h-10 w-10 shrink-0 place-items-center self-start rounded-full"><Icon d={ICONS.pin} /></span>
                <div>
                  <h3 className="text-sm text-[#A3A3A3]">Office address</h3>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-white/90">
                    {ADDRESS.map((l) => <span key={l} className="block">{l}</span>)}
                  </address>
                  <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#B7F63B] hover:underline">
                    Get directions <Icon d={ICONS.arrow} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form. Below lg it comes first, so links to #contact-form land on it */}
          <div className="clay order-first flex w-full min-w-0 flex-col justify-center lg:order-none rounded-[2rem] p-5 sm:p-6">
            {status === "success" ? (
              <div className="grid min-h-96 content-center text-center" role="status">
                <span className="clay-lime w-14 h-14 rounded-full grid place-items-center mx-auto mb-5 text-2xl font-bold">✓</span>
                <h3 className="text-2xl font-extrabold mb-2">
                  {mode === "mailto" ? "Almost done" : "Message sent"}
                </h3>
                <p className="text-[#A3A3A3] max-w-sm mx-auto">
                  {mode === "mailto"
                    ? "Your email app should open with the message filled in. Press send there to reach us."
                    : "Thanks for reaching out. We'll get back to you soon."}
                </p>
                <button onClick={reset} className="clay mx-auto mt-6 px-7 py-3 rounded-full font-semibold btn-press">
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-extrabold">Let&apos;s talk</h3>
                <p className="mb-4 mt-1 text-sm text-[#A3A3A3]">Drop us a message and we&apos;ll get back to you quickly.</p>

                <form onSubmit={onSubmit} noValidate className="space-y-3.5">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                  {field("name", "Full name", {
                    type: "text", autoComplete: "name", placeholder: "Your name",
                    value: values.name, onChange: (e) => set("name", e.target.value),
                    "aria-invalid": !!errors.name, "aria-describedby": errors.name ? "e-name" : undefined,
                  })}
                  {field("email", "Email address", {
                    type: "email", autoComplete: "email", placeholder: "you@company.com",
                    value: values.email, onChange: (e) => set("email", e.target.value),
                    "aria-invalid": !!errors.email, "aria-describedby": errors.email ? "e-email" : undefined,
                  })}
                  </div>

                  <div>
                    <label htmlFor="f-phone" className="block text-sm text-[#A3A3A3] mb-1.5">Phone number</label>
                    <div className="flex gap-3">
                      <span className="clay-inset px-4 grid place-items-center rounded-2xl text-[#A3A3A3]">+91</span>
                      <input
                        id="f-phone" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national"
                        placeholder="10-digit mobile number" className="field min-w-0 flex-1"
                        value={values.phone}
                        onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
                        aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined}
                      />
                    </div>
                    {errors.phone && <p id="e-phone" role="alert" className="mt-1 text-sm text-[#ff8f7f]">{errors.phone}</p>}
                  </div>

                  {field("message", "Your project", {
                    placeholder: "Tell us about your project...",
                    value: values.message, onChange: (e) => set("message", e.target.value),
                    "aria-invalid": !!errors.message, "aria-describedby": errors.message ? "e-message" : undefined,
                  })}

                  <label className="flex items-start gap-3 text-sm text-[#A3A3A3] cursor-pointer">
                    <input type="checkbox" className="mt-0.5 w-4 h-4 accent-[#B7F63B]" checked={values.updates} onChange={(e) => set("updates", e.target.checked)} />
                    I agree to receive communication from kodavvy.
                  </label>

                  <div>
                    <label className="flex items-start gap-3 text-sm text-[#A3A3A3] cursor-pointer">
                      <input
                        id="f-terms" type="checkbox" className="mt-0.5 w-4 h-4 accent-[#B7F63B]"
                        checked={values.terms} onChange={(e) => set("terms", e.target.checked)}
                        aria-invalid={!!errors.terms} aria-describedby={errors.terms ? "e-terms" : undefined}
                      />
                      I accept all Terms &amp; Conditions.
                    </label>
                    {errors.terms && <p id="e-terms" role="alert" className="mt-1 text-sm text-[#ff8f7f]">{errors.terms}</p>}
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-sm text-[#ff8f7f]">
                      Something went wrong while sending. Please try again, or email us at {EMAILS[0]}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="clay-lime w-full py-3 rounded-full font-bold btn-press disabled:opacity-60 disabled:cursor-wait"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ============ WHAT HAPPENS NEXT (white) ============ */}
      <section className="light bg-white text-[#080908] py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl xl:text-4xl font-extrabold mb-7 md:mb-9 leading-tight">
            What happens after you write to us
          </h2>
          <ol className="grid md:grid-cols-3 gap-5 lg:gap-7">
            {steps.map(([t, d], i) => (
              <li key={t} className="clay flex gap-4 rounded-3xl p-5 md:flex-col lg:p-6">
                <span className="clay-lime w-11 h-11 shrink-0 rounded-full grid place-items-center font-extrabold">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold mb-1">{t}</h3>
                  <p className="text-[#5c6057] leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ STYLES ============ */}
      <style>{`
        .clay {
          background: #1A1D18;
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            -8px -8px 22px rgba(255,255,255,.035),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            8px 8px 18px rgba(0,0,0,.55),
            0 0 24px rgba(183,246,59,.18),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }
        .clay-inset {
          background: #0f110e;
          box-shadow:
            inset 6px 6px 12px rgba(0,0,0,.7),
            inset -4px -4px 10px rgba(255,255,255,.04);
        }
        .light .clay {
          background: #F3F5EF;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.14),
            -10px -10px 24px rgba(255,255,255,.95),
            inset 5px 5px 10px rgba(255,255,255,.95),
            inset -7px -7px 14px rgba(8,9,8,.07);
        }
        .light .clay-lime {
          box-shadow:
            8px 8px 18px rgba(8,9,8,.2),
            inset 4px 4px 8px rgba(255,255,255,.6),
            inset -5px -5px 10px rgba(90,130,0,.4);
        }
        .field {
          width: 100%;
          background: #0f110e;
          color: #fff;
          border-radius: 1rem;
          padding: .6rem 1rem;
          box-shadow: inset 6px 6px 12px rgba(0,0,0,.7), inset -4px -4px 10px rgba(255,255,255,.04);
          border: 2px solid transparent;
          outline: none;
          transition: border-color .2s;
        }
        .field::placeholder { color: #A3A3A3; opacity: .7; }
        .field:focus { border-color: #B7F63B; }
        .field[aria-invalid="true"] { border-color: #ff8f7f; }
        textarea.field { resize: vertical; min-height: 5.5rem; }

        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }
        a:focus-visible, button:focus-visible { outline: 2px solid #B7F63B; outline-offset: 3px; }
        .light a:focus-visible, .light button:focus-visible { outline-color: #080908; }
      `}</style>
    </div>
  );
};

export default ContactUs;