/* Content of the /ecommerce page. Change text here, the sections update themselves. */
import {
  Backpack, Camera, Footprints, Gamepad2, Headphones, Lamp, Shirt, Watch,
  Armchair, Flower2, Dumbbell, Salad, Milk, Scissors, Palette, Gift, Sofa, Glasses,
} from "lucide-react";
import {
  SiWoocommerce, SiShopify, SiMagento, SiSquarespace, SiWordpress, SiReact, SiNextdotjs, SiNodedotjs, SiLaravel,
} from "react-icons/si";
import { FaShoppingCart, FaSyncAlt, FaMobileAlt, FaFileInvoice, FaStore, FaUsers } from "react-icons/fa";

/* Demo shop: sample products, nothing here is really sold */
export const products = [
  { id: "watch", name: "Smart Watch Series 8", price: 12999, icon: Watch },
  { id: "phones", name: "Wireless Headphones", price: 4299, icon: Headphones },
  { id: "shirt", name: "Cotton Shirt", price: 1499, icon: Shirt },
  { id: "lamp", name: "Desk Lamp", price: 2199, icon: Lamp },
  { id: "bag", name: "Travel Backpack", price: 2899, icon: Backpack },
  { id: "shoes", name: "Running Shoes", price: 3499, icon: Footprints },
  { id: "camera", name: "Compact Camera", price: 24999, icon: Camera },
  { id: "pad", name: "Game Controller", price: 3999, icon: Gamepad2 },
];

/* group: "ready" = ready-made platform, "custom" = store coded from scratch. Every "need" must be different. */
export const platforms = [
  {
    id: "woocommerce", group: "ready", name: "WooCommerce", icon: SiWoocommerce, wide: true, need: "Full control",
    text: "Customizable & scalable platform perfect for SMEs with strong SEO & marketing integrations.",
    points: ["Runs on WordPress and is open source", "You choose the hosting and own the site files", "Extensions for payments, shipping and SEO"],
  },
  {
    id: "shopify", group: "ready", name: "Shopify", icon: SiShopify, need: "Quick launch",
    text: "Fast setup with responsive templates and drag & drop builder for quick store launch.",
    points: ["Hosting and updates are handled for you", "Themes you can edit by drag & drop", "App store for extra features"],
  },
  {
    id: "magento", group: "ready", name: "Magento", icon: SiMagento, need: "Large catalogue",
    text: "Enterprise level open-source platform with advanced integrations & marketing tools.",
    points: ["Made for large product catalogues", "Run several stores from one admin", "Works best with a developer team behind it"],
  },
  {
    id: "wordpress", group: "ready", name: "WordPress", icon: SiWordpress, need: "Content & blog",
    text: "Content-first website with a blog and landing pages, and a store added through WooCommerce.",
    points: ["Your team can edit pages without code", "Blog and store under one login", "Large choice of themes and plugins"],
  },
  {
    id: "squarespace", group: "ready", name: "Squarespace", icon: SiSquarespace, need: "Design first",
    text: "Design focused platform ideal for creatives & small businesses.",
    points: ["Website, store and hosting in one place", "Designer-made templates", "Comfortable for a small product range"],
  },
  {
    id: "react", group: "custom", name: "React.js", icon: SiReact, need: "App-like feel",
    text: "A custom storefront where filters, cart and checkout respond without page reloads.",
    points: ["Design is built for your brand, not from a theme", "Reusable parts make new pages quicker to add", "Connects to any store backend through APIs"],
  },
  {
    id: "nextjs", group: "custom", name: "Next.js", icon: SiNextdotjs, need: "Speed & SEO",
    text: "React storefront with pages prepared on the server, so shoppers and search engines get them quickly.",
    points: ["Product pages are ready for search engines", "Built-in image optimization", "Can use Shopify or WooCommerce as the backend"],
  },
  {
    id: "nodejs", group: "custom", name: "Node.js", icon: SiNodedotjs, need: "Live updates",
    text: "Custom backend for stores that need live stock, order tracking or many connected services.",
    points: ["Real-time stock and order updates", "One API for website, mobile app and admin", "Pairs well with React.js and Next.js"],
  },
  {
    id: "laravel", group: "custom", name: "Laravel", icon: SiLaravel, need: "Custom workflows",
    text: "PHP framework for stores with their own pricing, approval or vendor rules.",
    points: ["Admin panel shaped around your process", "Login, roles and queues come with the framework", "Good fit for B2B and multi vendor stores"],
  },
];

export const stores = [
  {
    name: "The Luxe Haven", text: "Premium home décor", tags: ["Luxury UI", "Smart Checkout", "Personalization"],
    slug: "luxe-haven", headline: "Rooms with a quiet kind of luxury", cta: "Shop the room", layout: "split",
    nav: ["Living", "Bedroom", "Lighting"], from: "#1a2110", to: "#4f7a00", icons: [Sofa, Lamp, Armchair, Flower2],
    items: ["Velvet sofa", "Arc lamp", "Lounge chair", "Vase set"],
  },
  {
    name: "Fit Fuel", text: "Subscription fitness store", tags: ["Subscription", "Reviews", "Community"],
    slug: "fit-fuel", headline: "Your training, delivered monthly", cta: "Choose a plan", layout: "plans",
    nav: ["Plans", "Reviews", "Community"], from: "#14532d", to: "#3f7d20", icons: [Dumbbell, Salad, Milk],
    items: ["Strength box", "Balanced box", "Protein box"],
  },
  {
    name: "Urban Threads", text: "Fast fashion", tags: ["Fashion Store", "Mobile UX", "Fast Load"],
    slug: "urban-threads", headline: "New drop. Out now.", cta: "See the drop", layout: "grid",
    nav: ["New", "Men", "Women"], from: "#080908", to: "#48523a", icons: [Shirt, Footprints, Glasses, Backpack],
    items: ["Boxy tee", "Runners", "Shades", "Day pack"],
  },
  {
    name: "Crafty Creations", text: "DIY craft store", tags: ["Handmade", "Secure Pay", "Product Gallery"],
    slug: "crafty-creations", headline: "Made by hand, made by you", cta: "Browse kits", layout: "gallery",
    nav: ["Kits", "Tools", "Gifts"], from: "#3b4a12", to: "#64751f", icons: [Palette, Scissors, Gift, Flower2],
    items: ["Paint kit", "Paper kit", "Gift kit", "Flower kit"],
  },
];

export const modules = [
  { id: "store", icon: FaShoppingCart, title: "Online Store Development", text: "User-friendly online stores with secure payment gateways & responsive UI.",
    items: ["Product, category and search pages", "Cart and checkout flow", "Payment gateway setup", "Admin panel for products and orders"] },
  { id: "integrations", icon: FaSyncAlt, title: "eCommerce Integrations", text: "CRM, ERP, inventory & payment integrations for seamless workflow.",
    items: ["CRM and ERP connection", "Inventory sync", "Payment and shipping services", "Error logs, so failed syncs are easy to find"] },
  { id: "mobile", icon: FaMobileAlt, title: "Mobile Commerce", text: "Smooth shopping experience across mobile & desktop devices.",
    items: ["Mobile-first page layouts", "Touch-friendly cart and checkout", "Images sized for phones", "Testing on common screen sizes"] },
  { id: "invoice", icon: FaFileInvoice, title: "Invoice Management", text: "Automated billing & transaction tracking systems.",
    items: ["Invoices created from orders", "Tax fields set up for your business", "PDF download and email", "Payment status tracking"] },
  { id: "marketplace", icon: FaStore, title: "Marketplace Aggregators", text: "Multi vendor platforms with vendor management & search.",
    items: ["Vendor sign-up and approval", "A dashboard for every vendor", "Search across all vendors", "Commission and payout records"] },
  { id: "b2b", icon: FaUsers, title: "B2B & B2C Solutions", text: "Bulk ordering & personalized shopping experiences.",
    items: ["Bulk and repeat ordering", "Separate prices for customer groups", "Quote requests", "Personalized product lists"] },
];
