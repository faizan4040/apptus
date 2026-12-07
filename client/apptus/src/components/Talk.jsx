
import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUser,
  FaCommentDots,
  FaPaperPlane,
  FaCheck,
} from "react-icons/fa";

const socials = [
  { icon: <FaInstagram />, link: "https://instagram.com", label: "Instagram" },
  { icon: <FaFacebookF />, link: "https://facebook.com", label: "Facebook" },
  { icon: <FaLinkedinIn />, link: "https://linkedin.com", label: "LinkedIn" },
  { icon: <FaYoutube />, link: "https://youtube.com", label: "YouTube" },
];

/* Input field component */
const Field = ({ icon, as = "input", className = "", ...props }) => {
  const Tag = as;

  return (
    <div className="tk-field group relative">
      <span
        className={`tk-field-icon pointer-events-none absolute left-4 z-10 text-[#B7F63B] ${
          as === "textarea"
            ? "top-4"
            : "top-1/2 -translate-y-1/2"
        }`}
      >
        {icon}
      </span>

      <Tag
        {...props}
        aria-label={props.placeholder}
        className={`tk-input w-full bg-transparent py-3.5 pl-11 pr-4 text-sm text-white outline-none placeholder:text-[#A3A3A3] sm:text-base ${className}`}
      />
    </div>
  );
};

const Talk = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          form.current.reset();
        },
        (error) => {
          setLoading(false);
          setStatus("error");
          console.error(error);
        }
      );
  };

  return (
    <section className="tk-section relative overflow-hidden py-24 sm:py-28">
      <style>{`
        .tk-section {
          background: #FFFFFF;
        }

        @keyframes tk-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes tk-float-2 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }

        @keyframes tk-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .4; }
        }

        @keyframes tk-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes tk-pop {
          from {
            opacity: 0;
            transform: translateY(10px) scale(.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tk-anim { animation: none !important; }
          .tk-btn, .tk-social, .tk-field {
            transition: none !important;
          }
        }

        /* Form panel */
        .tk-panel {
          background: #1A1D18;
          border: 1px solid rgba(183, 246, 59, 0.12);
          border-radius: 44px;
          box-shadow:
            18px 18px 40px rgba(0, 0, 0, 0.12),
            -8px -8px 24px rgba(0, 0, 0, 0.025),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        /* Contact chip */
        .tk-chip {
          background: rgba(183, 246, 59, 0.10);
          color: #B7F63B;
          border: 1px solid rgba(183, 246, 59, 0.25);
          border-radius: 9999px;
        }

        /* Floating balls */
        .tk-ball {
          background: radial-gradient(
            circle at 30% 26%,
            #E2FF9C 0%,
            #B7F63B 55%,
            #78B51E 100%
          );
          border-radius: 9999px;
          color: #080908;
          box-shadow:
            8px 12px 20px rgba(92, 130, 28, 0.25),
            inset -6px -6px 12px rgba(92, 130, 28, 0.25),
            inset 6px 6px 12px rgba(255, 255, 255, 0.55);
        }

        /* Input fields */
        .tk-field {
          background: #080908;
          border: 1px solid rgba(163, 163, 163, 0.20);
          border-radius: 22px;
          box-shadow:
            inset 5px 5px 12px rgba(0, 0, 0, 0.25),
            inset -3px -3px 10px rgba(255, 255, 255, 0.025);
          transition: border-color .25s ease, box-shadow .25s ease;
        }

        .tk-field:focus-within {
          border-color: #B7F63B;
          box-shadow:
            inset 5px 5px 12px rgba(0, 0, 0, 0.25),
            0 0 0 3px rgba(183, 246, 59, 0.12);
        }

        .tk-input {
          resize: none;
        }

        .tk-input:-webkit-autofill,
        .tk-input:-webkit-autofill:hover,
        .tk-input:-webkit-autofill:focus {
          -webkit-text-fill-color: #FFFFFF;
          transition: background-color 5000s ease-in-out 0s;
        }

        /* Primary button */
        .tk-btn {
          color: #080908;
          background: linear-gradient(145deg, #C9FF61 0%, #B7F63B 100%);
          border-radius: 9999px;
          box-shadow:
            8px 10px 22px rgba(183, 246, 59, 0.20),
            inset -4px -4px 10px rgba(92, 130, 28, 0.16),
            inset 4px 4px 10px rgba(255, 255, 255, 0.45);
          transition:
            transform .2s ease,
            box-shadow .2s ease,
            opacity .2s ease;
        }

        .tk-btn:hover:not(:disabled) {
          transform: translateY(-4px);
          box-shadow:
            8px 14px 28px rgba(183, 246, 59, 0.30);
        }

        .tk-btn:active:not(:disabled) {
          transform: translateY(2px);
          box-shadow:
            3px 3px 8px rgba(183, 246, 59, 0.18),
            inset 5px 5px 10px rgba(92, 130, 28, 0.22);
        }

        .tk-btn:disabled {
          opacity: .75;
          cursor: wait;
        }

        /* Status messages */
        .tk-ok,
        .tk-err {
          border-radius: 20px;
          animation: tk-pop .35s ease-out;
        }

        .tk-ok {
          background: rgba(183, 246, 59, 0.12);
          color: #B7F63B;
          border: 1px solid rgba(183, 246, 59, 0.3);
        }

        .tk-err {
          background: rgba(239, 68, 68, 0.12);
          color: #FCA5A5;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        /* Contact card */
        .tk-card {
          background: #1A1D18;
          border: 1px solid rgba(183, 246, 59, 0.15);
          border-radius: 44px;
          box-shadow:
            18px 20px 40px rgba(0, 0, 0, 0.14),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        /* Contact information rows */
        .tk-row {
          background: rgba(255, 255, 255, 0.045);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 26px;
          box-shadow:
            6px 7px 14px rgba(0, 0, 0, 0.20),
            inset 1px 1px 4px rgba(255, 255, 255, 0.035);
          transition:
            border-color .25s ease,
            transform .25s ease,
            background .25s ease;
        }

        .tk-row:hover {
          transform: translateX(4px);
          border-color: rgba(183, 246, 59, 0.35);
          background: rgba(183, 246, 59, 0.055);
        }

        .tk-row-icon {
          background: #B7F63B;
          border-radius: 9999px;
          color: #080908;
          box-shadow:
            3px 4px 8px rgba(0, 0, 0, 0.30),
            inset 2px 2px 4px rgba(255, 255, 255, 0.4);
        }

        /* Social icons */
        .tk-social {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9999px;
          color: #FFFFFF;
          transition:
            transform .25s ease,
            color .25s ease,
            background .25s ease,
            border-color .25s ease;
        }

        .tk-social:hover {
          transform: translateY(-5px) scale(1.08);
          color: #080908;
          background: #B7F63B;
          border-color: #B7F63B;
        }

        /* Small green indicator */
        .tk-dot {
          background: radial-gradient(
            circle at 30% 26%,
            #E2FF9C 0%,
            #B7F63B 55%,
            #78B51E 100%
          );
          border-radius: 9999px;
          box-shadow: 2px 3px 8px rgba(183, 246, 59, 0.3);
        }
      `}</style>

      {/* White background with subtle lime glow */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full blur-[130px]"
        style={{ background: "rgba(183, 246, 59, 0.10)" }}
      />

      <div
        className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full blur-[130px]"
        style={{ background: "rgba(183, 246, 59, 0.10)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-stretch gap-14 lg:grid-cols-2 lg:gap-12">

          {/* LEFT – FORM */}
          <div className="tk-panel p-6 sm:p-10">

            <span className="tk-chip inline-flex items-center gap-2.5 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em]">
              <span
                className="tk-ball tk-anim inline-block h-2.5 w-2.5"
                style={{
                  animation: "tk-pulse 1.8s ease-in-out infinite",
                  boxShadow: "none",
                }}
              />
              Contact Us
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let’s{" "}
              <span className="text-[#B7F63B]">
                Talk
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-[#A3A3A3] sm:text-lg">
              Tell us about your idea. We’ll get back with insights, timelines,
              and honest answers.
            </p>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="mt-8 space-y-5"
            >

              <Field
                icon={<FaUser />}
                type="text"
                name="name"
                placeholder="Your Name"
                autoComplete="name"
                required
              />

              <div className="grid gap-5 sm:grid-cols-2">

                <Field
                  icon={<FaEnvelope />}
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  autoComplete="email"
                  required
                />

                <Field
                  icon={<FaPhoneAlt />}
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  autoComplete="tel"
                />

              </div>

              <Field
                as="textarea"
                icon={<FaCommentDots />}
                rows="5"
                name="message"
                placeholder="Your Message"
                required
              />

              {/* SUCCESS MESSAGE */}
              {status === "success" && (
                <div
                  role="status"
                  className="tk-ok flex items-center gap-3 px-5 py-3 text-sm font-semibold"
                >
                  <FaCheck className="shrink-0" />
                  Message sent successfully! We’ll be in touch soon.
                </div>
              )}

              {/* ERROR MESSAGE */}
              {status === "error" && (
                <div
                  role="alert"
                  className="tk-err px-5 py-3 text-sm font-semibold"
                >
                  Failed to send message. Please try again.
                </div>
              )}

              {/* CTA BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="tk-btn group flex w-full cursor-pointer items-center justify-center gap-3 px-10 py-4 font-bold sm:w-auto"
              >
                {loading ? (
                  <>
                    <span
                      className="tk-anim inline-block h-4 w-4 rounded-full border-2 border-black/30 border-t-black"
                      style={{
                        animation: "tk-spin .8s linear infinite",
                      }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>

            </form>
          </div>

          {/* RIGHT – CONTACT CARD */}
          <div className="relative">

            {/* Floating decorative balls */}
            <div
              aria-hidden
              className="tk-ball tk-anim pointer-events-none absolute -right-3 -top-6 z-10 hidden h-16 w-16 sm:block"
              style={{
                animation: "tk-float 5s ease-in-out infinite",
              }}
            />

            <div
              aria-hidden
              className="tk-ball tk-anim pointer-events-none absolute -bottom-5 -left-4 z-10 hidden h-12 w-12 sm:block"
              style={{
                animation: "tk-float-2 6s ease-in-out infinite",
              }}
            />

            <div className="tk-card relative flex h-full flex-col p-8 text-white sm:p-10">

              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-extrabold">
                  Hi!
                </h3>

                <span
                  className="tk-dot tk-anim inline-block h-3 w-3"
                  style={{
                    animation: "tk-pulse 1.8s ease-in-out infinite",
                  }}
                />
              </div>

              <p className="mt-1 text-sm text-[#A3A3A3] sm:text-base">
                We usually reply within 24 hours.
              </p>

              {/* Contact details */}
              <div className="mt-8 space-y-5">

                <div className="tk-row flex items-center gap-4 px-5 py-4">
                  <span className="tk-row-icon grid h-11 w-11 shrink-0 place-items-center">
                    <FaPhoneAlt />
                  </span>

                  <a
                    href="tel:+919811662960"
                    className="font-semibold text-white transition-colors hover:text-[#B7F63B]"
                  >
                    +91 9811662960
                  </a>
                </div>

                <div className="tk-row flex items-center gap-4 px-5 py-4">
                  <span className="tk-row-icon grid h-11 w-11 shrink-0 place-items-center">
                    <FaEnvelope />
                  </span>

                  <a
                    href="mailto:support@example.com"
                    className="break-all font-semibold text-white transition-colors hover:text-[#B7F63B]"
                  >
                    support@example.com
                  </a>
                </div>

                <div className="tk-row flex items-center gap-4 px-5 py-4">
                  <span className="tk-row-icon grid h-11 w-11 shrink-0 place-items-center">
                    <FaMapMarkerAlt />
                  </span>

                  <span className="font-semibold text-white">
                    Noida & Jaipur, India
                  </span>
                </div>

              </div>

              {/* Social links */}
              <div className="mt-auto pt-8">

                <hr className="mb-7 border-white/15" />

                <p className="mb-4 text-sm font-bold tracking-wide text-white">
                  Connect with us
                </p>

                <div className="flex gap-4">
                  {socials.map((item, i) => (
                    <a
                      key={i}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="tk-social grid h-12 w-12 place-items-center"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Talk;
