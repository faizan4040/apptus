/* The demo websites on /web. "widget" is the part that can be played with. */
import { Building2, Gamepad2, HeartPulse, House, ShoppingBag, Ticket, Users, UtensilsCrossed } from "lucide-react";

export const webSites = [
  {
    id: "health", icon: HeartPulse, short: "Healthcare", name: "CarePoint", widget: "booking", tab: "Book", cta: "Book a visit",
    title: "Good health starts with a good doctor", sub: "Pick a doctor, choose a time and you are done.",
    items: [["General check-up", "Full body check"], ["Heart care", "ECG and advice"], ["Dental care", "Clean and repair"], ["Video visit", "Talk from home"]],
  },
  {
    id: "events", icon: Ticket, short: "Events", name: "LiveNight", widget: "seats", tab: "Seats", cta: "Pick your seats",
    title: "The best seat in the house is yours", sub: "See the hall, tap a seat, get your ticket.",
    items: [["Live concert", "Music night"], ["Stand-up show", "Two hours of fun"], ["Tech meetup", "Talks and people"], ["Theatre", "A classic play"]],
  },
  {
    id: "sports", icon: Gamepad2, short: "Sports", name: "GoalZone", widget: "penalty", tab: "Play", cta: "Take a penalty",
    title: "Don't just watch. Play.", sub: "Five shots, one keeper. How many can you score?",
    items: [["Match centre", "Scores and news"], ["Mini games", "Play in the browser"], ["Teams", "Squads and players"], ["Fan club", "Meet other fans"]],
  },
  {
    id: "estate", icon: House, short: "Real Estate", name: "UrbanNest", widget: "tour", tab: "Tour", cta: "Walk inside",
    title: "Walk into your new home from here", sub: "Look around the rooms and check your monthly EMI.",
    items: [["2 BHK flat", "City centre"], ["3 BHK villa", "With a garden"], ["Studio", "Near the metro"], ["Office space", "Ready to move"]],
  },
  {
    id: "food", icon: UtensilsCrossed, short: "Restaurant", name: "Spice Route", widget: "cart", tab: "Menu", cta: "Order now",
    title: "Hot food, straight from our kitchen", sub: "Add your favourites and order in a few taps.",
    items: [["Paneer tikka", "Smoky and soft", 240, "🍢"], ["Veg biryani", "Slow cooked", 220, "🍛"], ["Margherita pizza", "Fresh basil", 299, "🍕"], ["Mango lassi", "Thick and cold", 90, "🥭"]],
  },
  {
    id: "social", icon: Users, short: "Social", name: "Circle", widget: "feed", tab: "Feed", cta: "Join the talk",
    title: "Your people are already here", sub: "Post something, like something, say hello.",
    items: [["Groups", "Find your crowd"], ["Messages", "Fast and private"], ["Photos", "Share the moment"], ["Events", "Meet offline too"]],
  },
  {
    id: "shop", icon: ShoppingBag, short: "Online Store", name: "Nova Store", widget: "cart", tab: "Shop", cta: "Start shopping",
    title: "New season. New favourites.", sub: "Add to cart and check out in seconds.",
    items: [["Street sneakers", "Light and soft", 2499, "👟"], ["Classic watch", "Steel strap", 3999, "⌚"], ["Day backpack", "Fits a laptop", 1799, "🎒"], ["Headphones", "Deep, clear sound", 2999, "🎧"]],
  },
  {
    id: "business", icon: Building2, short: "Business", name: "Northline", widget: "booking", tab: "Meet us", cta: "Book a meeting",
    title: "We help your business move faster", sub: "One team for planning, building and support.",
    items: [["Consulting", "Plan the next step"], ["Accounting", "Clean, clear books"], ["Marketing", "Reach new people"], ["Support", "Help when you need it"]],
  },
];

export const siteById = (id) => webSites.find((s) => s.id === id);

/* "Spice Route" → "spiceroute.com" (keeps Hindi and other letters) */
export const urlOf = (name, site) => `${(name || site.name).toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, "") || "yourwebsite"}.com`;

/* The first message on the contact page */
export const siteBrief = ({ site, name, look, plan }) => [
  "Hi Kodavvy, I want to build a website.",
  `Website type: ${site.short}`,
  name && `Website name: ${name}`,
  `Look: ${look[0].toUpperCase()}${look.slice(1)}`,
  plan && `Plan: ${plan}`,
].filter(Boolean).join("\n");
