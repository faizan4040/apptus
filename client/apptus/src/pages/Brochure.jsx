import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Download, Mail, FileText, CheckCircle, Eye, Star, Shield, Zap, Users } from "lucide-react";

const Brochure = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleDownload = () => {
    if (!validate(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Trigger actual download — replace "/brochure.pdf" with your real file path
      const link = document.createElement("a");
      link.href = "/brochure.pdf";
      link.download = "kodavvy-brochure-2026.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1800);
  };

  const highlights = [
    { icon: Zap,    label: "AI & GenAI Solutions" },
    { icon: Shield, label: "Enterprise Security" },
    { icon: Users,  label: "50+ Client Case Studies" },
    { icon: Star,   label: "Award-Winning Products" },
  ];

  const stats = [
    { val: "48", label: "Pages" },
    { val: "2026", label: "Edition" },
    { val: "PDF", label: "Format" },
    { val: "Free", label: "Download" },
  ];

  return (
    <section className="py-28 px-6 bg-[#f5f5f0] relative overflow-hidden">

      {/* Decorative circles */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full border-4 border-black/5 pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full border-4 border-black/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full border border-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-4"
        >
          <div className="w-8 h-0.5 bg-[#b5f23d]" />
          <p className="text-sm font-black uppercase tracking-[0.3em] text-gray-500">Company Resource</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT CONTENT ── */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-black text-[#b5f23d] px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <FileText size={13} />
              PDF · 2026 Edition
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black leading-[1.05] mb-6">
              Download{" "}
              <span className="inline-block">
                <span className="text-black bg-[#b5f23d] px-3 py-1 rounded-[70px] inline-block leading-tight">
                  kodavvy
                </span>
              </span>
              <span className="block mt-3">Brochure</span>
            </h2>

            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
              Explore our AI solutions, enterprise case studies, product offerings,
              and digital transformation strategies — all in one beautifully designed document.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 bg-white border-2 border-black/10 hover:border-[#b5f23d] rounded-xl px-4 py-3 transition-all duration-200 group cursor-default"
                  >
                    <div className="w-7 h-7 bg-[#b5f23d] rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <Icon size={13} className="text-black" />
                    </div>
                    <span className="text-xs font-black text-black uppercase tracking-wide">{h.label}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Form */}
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="flex flex-col sm:flex-row gap-3 mb-2">
                    {/* Email input */}
                    <div className="relative flex-1">
                      <Mail
                        size={16}
                        className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400 pointer-events-none"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(""); }}
                        placeholder="Enter your email address"
                        className={`w-full pl-11 pr-4 py-4 rounded-full bg-white border-2 text-black placeholder-gray-400 text-sm font-medium outline-none transition-all duration-200 ${
                          error
                            ? "border-red-400 focus:border-red-500"
                            : "border-black/10 focus:border-[#b5f23d]"
                        }`}
                      />
                    </div>

                    {/* Download button */}
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleDownload}
                      disabled={loading}
                      className="relative flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-black text-white font-black text-sm uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-[#b5f23d] hover:text-black disabled:opacity-70 disabled:cursor-not-allowed min-w-40"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 cursor-pointer">
                          <Download size={15} />
                          Download
                        </span>
                      )}
                    </motion.button>
                  </div>

                  {/* Error */}
                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-red-500 text-xs font-bold ml-4 mb-1"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <p className="text-xs text-gray-400 font-medium ml-4">
                    🔒 We respect your privacy. No spam ever.
                  </p>
                </motion.div>
              ) : (
                /* Success state */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-4 bg-[#b5f23d] rounded-2xl px-6 py-5"
                >
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle size={18} className="text-[#b5f23d]" />
                  </div>
                  <div>
                    <p className="font-black text-black text-sm">Download started!</p>
                    <p className="text-black/60 text-xs mt-0.5">Check your downloads folder for the PDF.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── RIGHT CARD ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Glow behind card */}
            <div className="absolute -inset-4 bg-[#b5f23d]/20 blur-3xl rounded-3xl pointer-events-none" />

            <div className="relative rounded-3xl overflow-hidden border-2 border-black/10 bg-white shadow-2xl group">

              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3 bg-black">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-[#b5f23d]" />
                </div>
                <span className="text-[#b5f23d] text-xs font-black uppercase tracking-widest">kodavvy-brochure-2026.pdf</span>
                <div className="w-16" />
              </div>

              {/* Brochure preview area */}
              <div className="relative overflow-hidden bg-linear-to-br from-black via-gray-900 to-black h-72 flex items-center justify-center">
                {/* Mock brochure cover design */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(circle at 20% 50%, #b5f23d 0%, transparent 50%), radial-gradient(circle at 80% 20%, #b5f23d 0%, transparent 40%)"
                  }}
                />

                {/* Brochure mock */}
                <div className="relative w-44 h-60 bg-white rounded-xl shadow-2xl overflow-hidden border border-white/10 group-hover:scale-105 transition-transform duration-500">
                  <div className="bg-black h-20 flex items-end p-3">
                    <div>
                      <div className="w-6 h-6 bg-[#b5f23d] rounded-full flex items-center justify-center mb-1">
                        <span className="text-black font-black text-[8px]">K</span>
                      </div>
                      <p className="text-[#b5f23d] font-black text-[9px] uppercase tracking-widest">kodavvy</p>
                    </div>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="bg-[#b5f23d] h-1.5 w-16 rounded-full" />
                    <div className="bg-gray-200 h-1 w-full rounded-full" />
                    <div className="bg-gray-200 h-1 w-4/5 rounded-full" />
                    <div className="bg-gray-200 h-1 w-3/5 rounded-full" />
                    <div className="mt-3 bg-gray-100 rounded-lg h-14 flex items-center justify-center">
                      <div className="w-8 h-8 bg-[#b5f23d]/30 rounded-full" />
                    </div>
                    <div className="bg-gray-200 h-1 w-full rounded-full" />
                    <div className="bg-gray-200 h-1 w-2/3 rounded-full" />
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute top-4 right-4 bg-[#b5f23d] text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                  2026 Edition
                </div>

                {/* Preview button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <button className="flex items-center gap-2 bg-white text-black font-black text-xs uppercase tracking-widest px-5 py-2.5 rounded-full">
                    <Eye size={13} /> Preview
                  </button>
                </div>
              </div>

              {/* Stats strip */}
              <div className="grid grid-cols-4 divide-x-2 divide-black/10 border-t-2 border-black/10">
                {stats.map((s, i) => (
                  <div key={i} className="py-4 text-center">
                    <p className="text-lg font-black text-black">{s.val}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Card footer */}
              <div className="px-6 py-5 border-t-2 border-black/10">
                <h3 className="text-base font-black text-black mb-1">
                  Company Overview & Services
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Explore our AI solutions, case studies, product offerings, and enterprise success strategies — all in 48 pages.
                </p>
                <div className="flex items-center gap-2 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-[#b5f23d] text-[#b5f23d]" />
                  ))}
                  <span className="text-xs font-bold text-gray-400 ml-1">Trusted by 200+ businesses</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Brochure;