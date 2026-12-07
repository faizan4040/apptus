import React, { useState } from "react";

import wordpress from "../assets/icons/wordpress.png";
import java from "../assets/icons/java.png";
import kotlin from "../assets/icons/kotlin.png";
import laravel from "../assets/icons/larevel.png";
import objective from "../assets/icons/objective.png";
import react from "../assets/icons/react.png";
import swift from "../assets/icons/swift.png";
import vue from "../assets/icons/Vue.png";
import angular from "../assets/icons/angular.png";
import flutter from "../assets/icons/Flutter.png";

// Naye logos CDN se aate hain. Local PNG chahiye to import karke `icon` me daal do.
const dv = (name, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;
const si = (slug) => `https://cdn.simpleicons.org/${slug}`;

// abbr = logo load na ho (ya logo na ho) to clay badge me ye dikhega
const techs = [
  // ---- existing ----
  { name: "WORDPRESS", desc: "CMS Development", icon: wordpress, abbr: "WP" },
  { name: "KOTLIN", desc: "Android App Development", icon: kotlin, abbr: "KT" },
  { name: "OBJECTIVE-C", desc: "Backend Development", icon: objective, abbr: "OC" },
  { name: "FLUTTER", desc: "Hybrid App Development", icon: flutter, abbr: "FL" },
  { name: "REACT JS", desc: "Frontend Development", icon: react, abbr: "RE" },
  { name: "ANGULAR", desc: "Frontend Development", icon: angular, abbr: "NG" },
  { name: "JAVA", desc: "Backend Development", icon: java, abbr: "JV" },
  { name: "VUE JS", desc: "Frontend Development", icon: vue, abbr: "VU" },
  { name: "LARAVEL", desc: "Web Backend Development", icon: laravel, abbr: "LV" },
  { name: "SWIFT", desc: "iOS Development", icon: swift, abbr: "SW" },
  // ---- new ----
  { name: "PYTHON", desc: "AI & ML Workflows", icon: dv("python"), abbr: "PY" },
  { name: "OPENAI", desc: "Cognitive Reasoning", abbr: "AI" },
  { name: "FASTAPI", desc: "Async Python APIs", icon: dv("fastapi"), abbr: "FA" },
  { name: "AWS CLOUD", desc: "Cloud Infrastructure", icon: dv("amazonwebservices"), abbr: "AWS" },
  { name: "DOCKER", desc: "Containerization", icon: dv("docker"), abbr: "DK" },
  { name: "KUBERNETES", desc: "Cluster Orchestration", icon: dv("kubernetes"), abbr: "K8" },
  { name: "TERRAFORM", desc: "Infrastructure as Code", icon: dv("terraform"), abbr: "TF" },
  { name: "GO (GOLANG)", desc: "High-Throughput Services", icon: dv("go"), abbr: "GO" },
  { name: "NODE.JS", desc: "Event-Driven Backends", icon: dv("nodejs"), abbr: "ND" },
  { name: "RUST", desc: "Memory-Safe Systems", icon: dv("rust"), abbr: "RS" },
  { name: "POSTGRESQL", desc: "ACID Relational Storage", icon: dv("postgresql"), abbr: "PG" },
  { name: "REDIS", desc: "In-Memory Caching", icon: dv("redis"), abbr: "RD" },
  { name: "GRAPHQL", desc: "Typed API Queries", icon: si("graphql"), abbr: "GQ" },
  { name: "MONGODB", desc: "Document Persistence", icon: dv("mongodb"), abbr: "MG" },
  { name: "NEXT.JS", desc: "Full-Stack Web", icon: dv("nextjs"), abbr: "NX" },
  { name: "TYPESCRIPT", desc: "Static Type Safety", icon: dv("typescript"), abbr: "TS" },
  { name: "REACT NATIVE", desc: "Cross-Platform Mobile", icon: dv("react"), abbr: "RN" },
];

// 3 rows me barabar baant do — naya tool add karoge to rows khud adjust hongi
const ROWS = 3;
const perRow = Math.ceil(techs.length / ROWS);
const techRows = Array.from({ length: ROWS }, (_, r) =>
  techs.slice(r * perRow, (r + 1) * perRow)
);

const Technologies = () => {
  return (
    <section className="tc-section py-16 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADER ================= */}
        <div className="mb-10 sm:mb-14 flex justify-center lg:justify-end">
          <div className="max-w-2xl text-center lg:text-right">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Technologies{" "}
              <span className="bg-linear-to-r from-[#B7F63B] to-white bg-clip-text text-transparent">
                We Use
              </span>
            </h2>

            <p className="text-[#A3A3A3] text-sm sm:text-base lg:text-lg mt-4 leading-relaxed">
              We specialize in modern software, scalable mobile apps,
              and robust digital solutions to keep your business ahead.
            </p>
          </div>
        </div>

        {/* ================= SLIDERS ================= */}
        <div className="tc-fade">
          <Slider items={techRows[0]} direction="left" pace={3.2} offset={0} />
          <Slider items={techRows[1]} direction="right" pace={3.6} offset={0.35} />
          <div className="hidden sm:block">
            <Slider items={techRows[2]} direction="left" pace={3.4} offset={0.65} />
          </div>
        </div>
      </div>

      {/* ================= STYLES (claymorphism) ================= */}
      <style>{`
        .tc-section {
          background: #080908;
        }

        .tc-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
          mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
        }

        .tc-card {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 24px;
          box-shadow:
            8px 8px 18px rgba(0, 0, 0, 0.60),
            -6px -6px 14px rgba(255, 255, 255, 0.04),
            inset -4px -4px 8px rgba(0, 0, 0, 0.35),
            inset 4px 4px 8px rgba(255, 255, 255, 0.05);
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .tc-card:hover {
          transform: translateY(-6px);
          box-shadow:
            12px 18px 26px rgba(0, 0, 0, 0.65),
            0 0 22px rgba(183, 246, 59, 0.22),
            inset -4px -4px 8px rgba(0, 0, 0, 0.35),
            inset 4px 4px 8px rgba(255, 255, 255, 0.06);
        }

        /* logo socket — light, taaki colored / dark logos dikhte rahen */
        .tc-logo {
          background: linear-gradient(145deg, #eef0ea, #ffffff);
          border-radius: 16px;
          box-shadow:
            inset 4px 4px 9px rgba(8, 9, 8, 0.18),
            inset -4px -4px 9px rgba(255, 255, 255, 0.95);
        }

        .tc-row:hover .tc-track { animation-play-state: paused; }

        @keyframes slideLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes slideRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .tc-track { animation: none !important; }
          .tc-card { transition: none; }
        }
      `}</style>
    </section>
  );
};

const Slider = ({ items, direction, pace = 3.2, offset = 0 }) => {
  const duration = items.length * pace;
  const loopData = [...items, ...items]; // 2 same halves → seamless loop at -50%

  return (
    <div className="tc-row relative overflow-hidden py-4 sm:py-5">
      <div
        className="tc-track flex w-max"
        style={{
          animation: `${direction === "left" ? "slideLeft" : "slideRight"} ${duration}s linear ${-duration * offset}s infinite`,
        }}
      >
        {loopData.map((tech, i) => (
          <MiniCard
            key={`${direction}-${i}`}
            tech={tech}
            hidden={i >= items.length}
          />
        ))}
      </div>
    </div>
  );
};

const CardLogo = ({ tech }) => {
  const [failed, setFailed] = useState(false);

  return (
    <span className="tc-logo grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center">
      {tech.icon && !failed ? (
        <img
          src={tech.icon}
          alt=""
          loading="lazy"
          draggable="false"
          onError={() => setFailed(true)}
          className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
        />
      ) : (
        <span className="text-[11px] font-extrabold tracking-tight text-[#080908]">
          {tech.abbr}
        </span>
      )}
    </span>
  );
};

const MiniCard = ({ tech, hidden }) => (
  <div
    aria-hidden={hidden || undefined}
    className="
      tc-card
      shrink-0
      w-50
      sm:w-57.5
      lg:w-65
      mr-4 sm:mr-6
      px-4 py-3 sm:px-5 sm:py-3.5
      flex items-center gap-3 sm:gap-4
    "
  >
    <CardLogo tech={tech} />
    <div className="min-w-0">
      <h4 className="font-bold text-white text-xs sm:text-sm truncate">
        {tech.name}
      </h4>
      <p className="text-[#A3A3A3] text-[11px] sm:text-xs truncate">
        {tech.desc}
      </p>
    </div>
  </div>
);

export default Technologies;