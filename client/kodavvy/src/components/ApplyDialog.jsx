import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, X } from "lucide-react";
import { rupees, years } from "../data/jobs";

const EMPTY = { name: "", email: "", phone: "", resume: "", note: "" };

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = "Enter a 10-digit Indian mobile number.";
  if (v.resume.trim() && !/^(https?:\/\/)?[^\s/]+\.[^\s/]+/.test(v.resume.trim())) e.resume = "Enter a full link, or leave this empty.";
  return e;
};

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block pl-2 text-sm font-bold">{label}</label>
      {children}
      {(error || hint) && (
        <p id={`${id}-msg`} className={`mt-2 pl-2 text-sm ${error ? "font-bold text-[#9B1C1C]" : "text-[#48523A]"}`}>{error || hint}</p>
      )}
    </div>
  );
}

/** Application form. There is no server for applications yet, so it prepares an email
 *  to `email`; the applicant attaches the resume and sends it from their own mail app.
 *  job = null means a general application. */
export default function ApplyDialog({ job, email, onClose }) {
  const ref = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    const { overflow } = document.body.style;
    dialog.showModal(); // native modal: Esc closes it and Tab stays inside
    dialog.querySelector("#apply-name")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      dialog.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  const set = (key) => (e) => {
    const value = key === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const subject = `${job ? `Application: ${job.title}` : "General application"} – ${values.name.trim()}`;
  const body = [
    `Role: ${job ? `${job.title} (${job.department})` : "General application"}`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: +91 ${values.phone}`,
    values.resume.trim() && `Resume / portfolio: ${values.resume.trim()}`,
    values.note.trim() && `\n${values.note.trim()}`,
  ].filter(Boolean).join("\n");
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return ref.current.querySelector(`#apply-${first}`).focus();
    window.location.href = mailto;
    setReady(true);
    ref.current.scrollTop = 0;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`);
      setCopied("Copied. Paste it into a new email.");
    } catch {
      setCopied(`Copy did not work. Please write to ${email}.`);
    }
  };

  const input = (key, extra) => ({
    id: `apply-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] || key === "resume" ? `apply-${key}-msg` : undefined,
    className: "ac-field w-full px-5 py-3.5 text-base placeholder:text-[#5B664A]",
    ...extra,
  });

  return (
    <dialog
      ref={ref}
      aria-labelledby="apply-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onMouseDown={(e) => { if (e.target === ref.current) onClose(); }}
      className="ac-clay m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain text-[#14170F] backdrop:bg-black/70"
    >
      <div className="p-5 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="apply-title" className="text-2xl font-black leading-tight sm:text-3xl">
              {ready ? "One last step" : job ? job.title : "Send us your resume"}
            </h2>
            <p className="mt-2 text-[#48523A]">
              {job ? `${job.department}, ${job.mode}, ${years(job.minYears)}, ${rupees(job.salary)}/month` : "We'll reach out when something fits."}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="ac-clay ac-ball ac-btn ac-ink flex h-12 w-12 shrink-0 items-center justify-center">
            <X className="h-5 w-5" />
          </button>
        </div>

        {ready ? (
          <div className="mt-7" role="status">
            <p className="text-lg leading-relaxed">
              Your email app should now be open with everything filled in. <strong>Attach your resume and press send.</strong> Your application reaches us only after you send that email.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href={mailto} className="ac-clay ac-chip ac-btn ac-ink inline-flex items-center gap-3 px-6 py-4 font-bold"><Mail className="h-5 w-5" /> Open email again</a>
              <button type="button" onClick={copy} className="ac-clay ac-chip ac-btn ac-lime inline-flex items-center gap-3 px-6 py-4 font-bold">
                {copied.startsWith("Copied") ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />} Copy details
              </button>
              <button type="button" onClick={() => setReady(false)} className="ac-clay ac-chip ac-btn px-6 py-4 font-bold">Edit details</button>
            </div>
            <p className="mt-6 text-[#48523A]">{copied || `Nothing opened? Copy the details and email them to ${email}.`}</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field id="apply-name" label="Full name" error={errors.name}><input {...input("name", { autoComplete: "name" })} /></Field>
            </div>
            <Field id="apply-email" label="Email" error={errors.email}><input {...input("email", { type: "email", autoComplete: "email" })} /></Field>
            <Field id="apply-phone" label="Mobile number" error={errors.phone}><input {...input("phone", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", placeholder: "10 digits" })} /></Field>
            <div className="sm:col-span-2">
              <Field id="apply-resume" label="Resume or portfolio link (optional)" error={errors.resume} hint="You can also attach the file itself in the next step.">
                <input {...input("resume", { type: "url", placeholder: "Google Drive, LinkedIn or website" })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="apply-note" label="Why are you a good fit? (optional)">
                <textarea {...input("note", { rows: 3, maxLength: 1000, style: { borderRadius: 26 } })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="ac-clay ac-chip ac-btn ac-ink inline-flex w-full items-center justify-center gap-3 px-6 py-4 text-base font-bold"><Mail className="h-5 w-5" /> Continue in email</button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
