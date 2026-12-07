// Images ko `src/assets/images/portfolio/` folder mein rakho (portfolio-images folder ki saari .webp files).
import parrotmoney from "../assets/images/portfolio/parrotmoney.webp";
import xorivotech from "../assets/images/portfolio/xorivotech.webp";
import titan from "../assets/images/portfolio/titan-fulfillment.webp";
import outstrive from "../assets/images/portfolio/outstrive.webp";
import andCommunication from "../assets/images/portfolio/and-communication.webp";
import ittihad from "../assets/images/portfolio/ittihad-umrah.webp";
import azProperty from "../assets/images/portfolio/az-property.webp";
import tittli from "../assets/images/portfolio/tittli.webp";
import awards from "../assets/images/portfolio/london-community-awards.webp";
import gwmicc from "../assets/images/portfolio/groundwater-gwmicc.webp";
import fundGuider from "../assets/images/portfolio/fund-guider.webp";
import zectagon from "../assets/images/portfolio/zectagon.webp";
import savingkaro from "../assets/images/portfolio/savingkaro.webp";
import savingkaroAdmin from "../assets/images/portfolio/savingkaro-admin.webp";
import constructezy from "../assets/images/portfolio/constructezy.webp";
import quickmason from "../assets/images/portfolio/quickmason.webp";
import lazzatbits from "../assets/images/portfolio/lazzatbits.webp";
import kaaf from "../assets/images/portfolio/kaaf-shoes.webp";

/*
  type     -> top tabs (Web Development / App Development / Software Development / Marketing)
  category -> filter chips
  Naya project add karna ho to bas ek object aur daal do, tabs/chips khud update ho jayenge.
*/
export const projectsData = [
  { id: 15, title: "ConstructEzy", category: "Construction", type: "Web Development", image: constructezy, link: "https://constructezy.com/", description: "Construction materials marketplace with location, search, and WhatsApp or call ordering." },
  { id: 16, title: "QuickMason", category: "Construction", type: "Web Development", image: quickmason, link: "https://nextconstruction.vercel.app/", description: "Construction store and labour hiring platform with live location tracking and 30-minute delivery." },
  { id: 18, title: "Kaaf Shoes", category: "E-commerce & Retail", type: "Web Development", image: kaaf, link: "https://nextkaaf-shoes-startup.vercel.app/", description: "Sneaker store with a product showcase, size and colour selection, and price at a glance." },
  { id: 17, title: "LazzatBits Masala", category: "E-commerce & Retail", type: "Web Development", image: lazzatbits, link: "https://nextlazzatbitsmasala.vercel.app/", description: "Spice brand store with a bold product slider, recipes and delivery location picker." },
  { id: 13, title: "SavingKaro", category: "Cashback & Affiliate", type: "Web Development", image: savingkaro, link: "https://savingkaro.com/", description: "Cashback and coupons platform with store search, rotating offer banners and a rewards feed." },
  { id: 14, title: "SavingKaro Admin Dashboard", category: "Cashback & Affiliate", type: "Software Development", image: savingkaroAdmin, link: "https://nexttr-savingkaro.vercel.app/", description: "Affiliate admin panel tracking clicks, conversions, revenue, payouts and profit with campaign reports." },
  { id: 1, title: "Parrot Money", category: "Fintech & Loans", type: "Web Development", image: parrotmoney, link: "https://parrotmoney.in/", description: "Home-loan comparison platform with loan details, EMI options and lender cards, no phone or PAN needed to start." },
  { id: 2, title: "Xorivotech", category: "Marketing & Agency", type: "Web Development", image: xorivotech, link: "https://xorivotech.com/", description: "Dark, bold website for a marketing agency, built around a laptop-mockup hero and a 100M+ views proof point." },
  { id: 3, title: "Titan Fulfillment", category: "Logistics & Fulfillment", type: "Web Development", image: titan, link: "https://www.titanfulfillment.com/", description: "E-commerce fulfillment partner site covering warehousing, FBA prep and Walmart-ready services." },
  { id: 4, title: "Outstrive", category: "IT & SaaS", type: "Web Development", image: outstrive, link: "https://outstrive.co/", description: "Clean product site for an IT automation, security and scalability platform with free-trial sign-up." },
  { id: 5, title: "AND Communication", category: "Fintech & Loans", type: "Web Development", image: andCommunication, link: "https://andcommunication.in/", description: "Credit card services website for India with finance management sections and a clear get-started flow." },
  { id: 6, title: "Ittihad Umrah", category: "Tour & Travel", type: "Web Development", image: ittihad, link: "https://www.ittihadumrah.com/", description: "Hajj and Umrah travel agency site with packages, services, FAQs and one-tap enquiry." },
  { id: 7, title: "AZ Property Solutions", category: "Real Estate", type: "Web Development", image: azProperty, link: "https://azpropertysolutions.com.au/", description: "Australian property investment site for co-living, rooming houses and SDA, with a cinematic video hero." },
  { id: 8, title: "Tittli", category: "E-commerce & Retail", type: "Web Development", image: tittli, link: "https://www.tittli.co.in/", description: "Fashion store for co-ords, night suits and comfort wear, with search, wishlist and deal-of-the-day." },
  { id: 9, title: "London Community Awards", category: "Events & Awards", type: "Web Development", image: awards, link: "https://communityawards.london/", description: "Awards website for nominations, award categories, event tickets and partners." },
  { id: 10, title: "GWMICC Groundwater", category: "Environment & Consulting", type: "Web Development", image: gwmicc, link: "https://groundwaterindia.com/", description: "ISO 9001 groundwater and mineral consultancy site with services, projects, case studies and summit pages." },
  { id: 11, title: "Fund Guider", category: "Fintech & Loans", type: "Web Development", image: fundGuider, link: "https://www.fundguider.in/", description: "Credit card and loan application site with bank-wise apply buttons and a quick lead form." },
  { id: 12, title: "Zectagon Technologies", category: "IT & SaaS", type: "Web Development", image: zectagon, link: "https://www.zectagon.com/", description: "Enterprise software, Next.js and AI automation company site with live stats and a project enquiry flow." },
];