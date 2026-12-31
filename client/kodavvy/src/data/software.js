/* All the text on the /software page. Change words here, not in the components. */
import {
  Activity, BadgeCheck, BarChart3, Blocks, Bot, Boxes, Brain, BriefcaseBusiness, Building2, CalendarCheck, CandlestickChart,
  Clapperboard, FileScan, Fingerprint, Gauge, GraduationCap, HeartPulse, Home, LayoutDashboard, Layers, Lightbulb, Link2,
  MessageSquareText, MessagesSquare, MonitorSmartphone, Palette, Receipt, ReceiptText, ScanSearch, ShieldCheck, ShoppingBag,
  Sparkles, SmilePlus, Ticket, TrendingUp, Trophy, Truck, UserRoundCheck, Users, UtensilsCrossed, Wallet, Workflow, Wrench, Zap,
} from "lucide-react";
import { FaLaravel, FaNodeJs, FaPython, FaReact, FaVuejs, FaWordpress } from "react-icons/fa";
import { SiBlockchaindotcom, SiDocker, SiKubernetes, SiMongodb, SiNextdotjs, SiPostgresql } from "react-icons/si";

/* The hero window: four products the visitor can use */
export const products = [
  { id: "crm", icon: LayoutDashboard, short: "Sales CRM", kind: "a sales CRM" },
  { id: "ai", icon: Bot, short: "AI Assistant", kind: "an AI assistant" },
  { id: "stock", icon: Boxes, short: "Inventory", kind: "inventory software" },
  { id: "bill", icon: ReceiptText, short: "Billing", kind: "billing software" },
];

export const saas = [
  { id: "subscription", icon: Wallet, title: "Subscription Billing", desc: "Plans, seats, upgrades and renewals that calculate themselves." },
  { id: "hr", icon: UserRoundCheck, title: "HR & Attendance", desc: "Check-ins, leave requests and approvals in one place." },
  { id: "booking", icon: CalendarCheck, title: "Online Booking", desc: "Customers pick a slot. Double bookings can't happen." },
  { id: "helpdesk", icon: Ticket, title: "Helpdesk & Support", desc: "Every customer question becomes a ticket with an owner." },
  { id: "learning", icon: GraduationCap, title: "Learning Platform", desc: "Lessons, progress and certificates for students or staff." },
  { id: "automation", icon: Workflow, title: "Workflow Automation", desc: "Build rules once and let the software do the follow-up." },
];

export const ai = [
  { id: "docs", icon: MessageSquareText, title: "Chat With Your Documents", desc: "Answers from your own files, with the source shown." },
  { id: "invoice", icon: FileScan, title: "Invoice & Bill Reader", desc: "Turns a photo of a bill into clean, ready-to-save data." },
  { id: "agent", icon: Sparkles, title: "AI Agents That Do Tasks", desc: "Finishes multi-step work and asks before anything important." },
  { id: "forecast", icon: TrendingUp, title: "Sales Forecasting", desc: "See where your sales are heading and plan stock and staff." },
  { id: "vision", icon: ScanSearch, title: "Quality Check by Camera", desc: "Spots damaged or missing items before they're shipped." },
  { id: "review", icon: SmilePlus, title: "Review & Feedback Analysis", desc: "Reads customer feedback and sends it to the right team." },
];

export const solutions = [
  { id: "realtime", icon: MessagesSquare, title: "Real-Time Software Systems", desc: "Build chat apps, live dashboards, gaming platforms, and collaborative tools with instant data updates and lightning-fast performance." },
  { id: "enterprise", icon: Building2, title: "Enterprise Software", desc: "Secure, scalable enterprise-grade solutions that streamline operations and boost productivity." },
  { id: "admin", icon: Users, title: "Admin Backend Portals", desc: "Manage users, operations, and data through intuitive dashboards." },
  { id: "customer", icon: ShoppingBag, title: "Customer Facing Apps", desc: "Sleek applications that improve engagement and satisfaction." },
  { id: "supply", icon: Truck, title: "Supply Chain Management", desc: "Track inventory, optimize logistics, and eliminate delays." },
  { id: "analytics", icon: BarChart3, title: "Analytics & Business Intelligence", desc: "Real-time dashboards and reports that help you make smarter decisions." },
  { id: "chain", icon: Link2, title: "Blockchain Applications", desc: "Build decentralized platforms, secure transactions, and transparent digital ecosystems." },
  { id: "market", icon: CandlestickChart, title: "Stock Market Platforms", desc: "Develop trading dashboards, financial analytics tools, and live market monitoring systems." },
  { id: "revenue", icon: Receipt, title: "Online Service & Revenue Platforms", desc: "From booking platforms to SaaS tools, we develop digital ecosystems that automate services and create scalable revenue streams." },
];

export const steps = [
  { id: "plan", icon: Lightbulb, title: "Client-Centric Planning", hint: "Try it: decide what goes in your first version.", desc: "Your business is unique, and your Software should be too. We start by understanding your vision, goals, and challenges to craft a custom Software that fits like a glove. Whether you're a startup looking for a game changing MVP or an enterprise needing a scalable solution, we build apps that are intuitive, high performing, and built to grow with you." },
  { id: "agile", icon: Zap, title: "Agile Development", hint: "Try it: finish a sprint and watch the software grow.", desc: "No more waiting months for a finished product! With our Agile development approach, we break the process into smaller, faster-moving sprints, ensuring you get quick updates, continuous improvements, and the flexibility to make changes on the go. This means faster delivery, reduced risks, and a Software that evolves with your business needs without the hassle." },
  { id: "qa", icon: ShieldCheck, title: "Quality Assurance", hint: "Try it: run the tests, then fix what they find.", desc: "Bugs? Security issues? Slow performance? Not on our watch! Our QA experts rigorously test every aspect of your Software speed, security, usability, and performance to ensure it runs smoothly across all devices. We don't just launch apps; we perfect them, so you get a reliable, secure, and seamless experience from day one." },
];

export const techs = [
  { id: "react", icon: FaReact, name: "React", layer: "Screens", desc: "Fast, reusable screens for dashboards and customer apps." },
  { id: "next", icon: SiNextdotjs, name: "Next.js", layer: "Screens", desc: "Quick-loading, search-friendly pages for SaaS products." },
  { id: "vue", icon: FaVuejs, name: "Vue.js", layer: "Screens", desc: "Lightweight UI framework for interactive dashboards." },
  { id: "wordpress", icon: FaWordpress, name: "WordPress", layer: "Screens", desc: "SEO-friendly CMS with fully customized themes and integrations." },
  { id: "node", icon: FaNodeJs, name: "Node.js", layer: "Logic", desc: "Event-driven architecture for scalable real-time apps." },
  { id: "laravel", icon: FaLaravel, name: "Laravel", layer: "Logic", desc: "Secure backend framework with role-based authentication." },
  { id: "python", icon: FaPython, name: "Python", layer: "Logic", desc: "The home of AI: models, predictions and document reading." },
  { id: "blockchain", icon: SiBlockchaindotcom, name: "Blockchain", layer: "Logic", desc: "Decentralized apps with secure transactions." },
  { id: "mongo", icon: SiMongodb, name: "MongoDB", layer: "Data", desc: "NoSQL database for scalable data management." },
  { id: "postgres", icon: SiPostgresql, name: "PostgreSQL", layer: "Data", desc: "Dependable database for orders, accounts and reports." },
  { id: "docker", icon: SiDocker, name: "Docker", layer: "Hosting", desc: "Containerized deployments for consistency." },
  { id: "kubernetes", icon: SiKubernetes, name: "Kubernetes", layer: "Hosting", desc: "Orchestrated microservices architecture." },
];
export const layers = [
  ["Screens", "What people see and click"],
  ["Logic", "The rules and the thinking"],
  ["Data", "Where everything is stored"],
  ["Hosting", "Where the software runs"],
];
/* A sensible starting stack for each kind of project */
export const stacks = [
  { id: "saas", label: "SaaS product", use: ["next", "node", "postgres", "docker", "kubernetes"] },
  { id: "ai", label: "AI tool", use: ["react", "python", "postgres", "docker"] },
  { id: "erp", label: "Business software", use: ["vue", "laravel", "postgres", "docker"] },
  { id: "live", label: "Real-time app", use: ["react", "node", "mongo", "docker", "kubernetes"] },
  { id: "web3", label: "Blockchain app", use: ["react", "node", "blockchain", "mongo", "docker"] },
];

export const challenges = [
  { icon: MonitorSmartphone, title: "Streamlined User Experience", pain: "Staff need training just to find a button.", fix: "Clear screens where the next step is always obvious." },
  { icon: Layers, title: "Cross-Platform Compatibility", pain: "Works on one laptop, breaks on a phone.", fix: "One system that works on phone, tablet and desktop." },
  { icon: Gauge, title: "Fast Performance Optimization", pain: "Every report ends with a loading spinner.", fix: "Tuned queries and caching, so pages open quickly." },
  { icon: TrendingUp, title: "Scalable Architecture", pain: "More customers means more crashes.", fix: "Built in parts that can grow when your traffic does." },
  { icon: Blocks, title: "Latest Development Technologies", pain: "Old software nobody dares to touch.", fix: "Modern, well-supported tools that are easy to update." },
  { icon: Palette, title: "Innovative Interface Design", pain: "Looks like a spreadsheet from years ago.", fix: "A clean design your team enjoys using every day." },
  { icon: Fingerprint, title: "Advanced Data Security", pain: "Everyone can see and change everything.", fix: "Roles, encryption, backups and a record of every change." },
  { icon: Link2, title: "Seamless System Integration", pain: "The same data typed into three tools.", fix: "Payments, accounts and messaging connected in one flow." },
  { icon: Wrench, title: "Continuous Support & Maintenance", pain: "The developer vanished after launch.", fix: "Updates, fixes and help that carry on after go-live." },
];

export const industries = [
  { id: "health", icon: HeartPulse, title: "Healthcare Solutions", desc: "Telemedicine platforms, appointment scheduling, wearable integrations, and automated patient management workflows.", modules: ["Video consultation", "Appointments", "Wearable data", "Patient records"], day: ["Patient books a visit from their phone", "Watch and heart data reach the doctor", "Doctor consults over video", "Follow-up reminder is sent automatically"] },
  { id: "events", icon: Clapperboard, title: "Events & Ticketing", desc: "Real-time seat selection, integrated payments, e-ticketing and live-stream event management.", modules: ["Seat selection", "Payments", "E-tickets", "Live stream"], day: ["Visitor picks a seat on the live map", "Payment is confirmed", "E-ticket with QR code arrives", "Gate scans it, or the stream opens"] },
  { id: "sports", icon: Trophy, title: "Sports & Gaming", desc: "Performance tracking, live stats dashboards, leaderboards and fan engagement platforms.", modules: ["Performance tracking", "Live stats", "Leaderboards", "Fan zone"], day: ["Match starts and stats go live", "Coach follows each player", "Leaderboard re-orders itself", "Fans vote for the best player"] },
  { id: "property", icon: Home, title: "Real Estate & Housing", desc: "3D virtual tours, property listings, lease tracking and smart payment systems.", modules: ["3D tours", "Listings", "Lease tracking", "Rent payments"], day: ["Buyer filters the listings", "Walks through the home in 3D", "Lease is signed and tracked", "Rent reminder and receipt go out"] },
  { id: "food", icon: UtensilsCrossed, title: "Food & Restaurant", desc: "Order management, delivery tracking, staff scheduling and inventory control.", modules: ["Orders", "Delivery tracking", "Staff schedule", "Inventory"], day: ["Order appears in the kitchen", "Ingredients leave the stock count", "Rider is assigned and tracked", "Tomorrow's shifts are planned"] },
  { id: "social", icon: MessagesSquare, title: "Social Networking", desc: "Real-time messaging, media sharing, community forums and event planning tools.", modules: ["Messaging", "Media sharing", "Forums", "Event planning"], day: ["Member joins a community", "Shares photos and videos", "Discussion grows in the forum", "The group plans a meet-up"] },
];

/* The planner at the bottom of the page */
export const kinds = [
  { id: "saas", icon: Layers, title: "SaaS product", say: "a SaaS product" },
  { id: "ai", icon: Brain, title: "AI software", say: "AI software" },
  { id: "business", icon: BriefcaseBusiness, title: "Business software", say: "business software" },
  { id: "app", icon: Activity, title: "Real-time platform", say: "a real-time platform" },
];
export const extras = ["Admin panel", "Online payments", "Mobile app", "WhatsApp / email alerts", "Reports", "AI features", "Staff roles", "Data import"];
export const stages = [
  ["idea", "I have an idea", "We start with planning and a clear first version."],
  ["old", "I have old software", "We study the current system and plan a safe move."],
  ["running", "My product is running", "We begin with a review, then add what's missing."],
];

export const realWork = {
  title: "SavingKaro Admin Dashboard",
  text: "An affiliate admin panel that tracks clicks, conversions, revenue, payouts and profit, with campaign reports for the team.",
  points: [[Activity, "Clicks and conversions"], [Wallet, "Payouts and profit"], [BadgeCheck, "Campaign reports"]],
  link: "https://trackwoo.com/",
};

export const softwareBrief = ({ product, name, kind, picked, stage, modules }) => [
  kind ? `Hi Kodavvy, I want to build ${kinds.find((k) => k.id === kind).say}.` : `Hi Kodavvy, I want to build ${product.kind}.`,
  name && `Company / product name: ${name}`,
  picked?.length > 0 && `Features: ${picked.join(", ")}`,
  modules?.length > 0 && `Industry modules: ${modules.join(", ")}`,
  stage && `Where I am: ${stages.find((s) => s[0] === stage)[1]}`,
].filter(Boolean).join("\n");
