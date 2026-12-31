/* ---- Nayi job yahan add karo ----
   Page ke stats, department filters aur counts is list se khud update hote hain.
   Job band ho jaye to uski entry hata do.
   mode: "On-Site" | "Hybrid" | "Remote",  salary: ₹ per month (sirf number) */
export const JOBS = [
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    minYears: 2,
    salary: 50000,
    desc: "Seeking a UI/UX Designer with 2+ years of experience in user-centered design for mobile and web interfaces. You'll craft intuitive experiences that delight users and drive engagement.",
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    department: "Software Developer",
    type: "Full-time",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    minYears: 3,
    salary: 80000,
    desc: "Hiring a Frontend Developer skilled in React, TypeScript, and Tailwind CSS to build fast, scalable web applications with pixel-perfect precision.",
  },
  {
    id: "seo-executive",
    title: "SEO Executive",
    department: "SEO",
    type: "Full-time",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    minYears: 1,
    salary: 40000,
    desc: "Looking for an SEO Executive with hands-on experience in keyword research, on-page optimization, and Google Analytics to drive organic growth.",
  },
  {
    id: "google-meta-ads-manager",
    title: "Google & Meta Ads Manager",
    department: "Marketing",
    type: "Full-time",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    minYears: 2,
    salary: 40000,
    desc: "Searching for an expert in Google and Meta ad platforms who can plan, execute, and optimize paid campaigns that deliver measurable ROI.",
  },
  {
    id: "ecommerce-account-executive",
    title: "eCommerce Account Executive",
    department: "eCommerce",
    type: "Full-time",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    minYears: 2,
    salary: 95000,
    desc: "Manage and grow online storefronts across Amazon, Flipkart, and other marketplaces — optimizing listings, inventory, and sales performance.",
  },
  {
    id: "ai-ml-engineer",
    title: "AI/ML Engineer",
    department: "AI & Development",
    type: "Full-time",
    mode: "Hybrid",
    location: "Jaipur, Rajasthan",
    minYears: 3,
    salary: 120000,
    desc: "Build and deploy machine learning models, LLM integrations, and AI automation pipelines that power next-generation enterprise products.",
  },
];

export const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
export const years = (n) => (n ? `${n}+ ${n === 1 ? "year" : "years"}` : "Freshers welcome");
