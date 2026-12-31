/* The sample apps visitors can play with in the phone. Same order as `industries` in mobile.js.
   Everything here is demo content: change names, prices and replies freely.
   opt.type: "chips" (pick one) | "seats" (seat map) | "addons" (extras with a price) | "emi" (loan calculator) */
import {
  HeartPulse, Stethoscope, Smile, Sparkles, Activity, Ticket, Music, Mic, PartyPopper, Cpu, Trophy, Goal, Dumbbell,
  Gamepad2, Medal, House, Building2, Castle, Warehouse, Trees, UtensilsCrossed, Pizza, Sandwich, Soup, CupSoda, Users,
  Camera, BookOpen, Plane, Palette,
} from "lucide-react";

export const demoApps = [
  {
    id: "health", short: "Healthcare", name: "CareNow", icon: HeartPulse, word: "visit",
    hello: "How are you feeling today?", search: "Search doctors", banner: ["See a doctor today", "On video or at the clinic"],
    action: "Book visit", opt: { type: "chips", label: "Pick a time", list: ["10:00", "11:30", "4:00", "6:30"] },
    stages: ["Visit booked", "Doctor assigned", "Doctor is ready", "Visit complete"],
    items: [
      { n: "General Physician", s: "Fever, cold, check-up", p: 499, icon: Stethoscope },
      { n: "Dentist", s: "Teeth and gums", p: 599, icon: Smile },
      { n: "Skin Specialist", s: "Skin and hair", p: 699, icon: Sparkles },
      { n: "Physiotherapist", s: "Pain and recovery", p: 549, icon: Activity },
    ],
    chat: [["Can I move my visit?", "Yes. Open Activity, choose the visit and pick a new time."], ["Is video available?", "Yes, every doctor here can also see you on video."]],
  },
  {
    id: "events", short: "Events", name: "ShowTime", icon: Ticket, word: "ticket",
    hello: "What are we watching?", search: "Search events", banner: ["Music Night", "Pick your own seats"],
    action: "Get tickets", opt: { type: "seats", label: "Choose your seats" }, pass: true,
    stages: ["Ticket confirmed", "QR pass ready", "Gates are open", "Enjoy the show"],
    items: [
      { n: "Music Night", s: "Saturday, 7 PM", p: 799, icon: Music },
      { n: "Stand-up Comedy", s: "Friday, 8 PM", p: 499, icon: Mic },
      { n: "Food Festival", s: "Sunday, 12 PM", p: 299, icon: PartyPopper },
      { n: "Tech Meetup", s: "Wednesday, 5 PM", p: 199, icon: Cpu },
    ],
    chat: [["Where is my ticket?", "It is in Activity. Show the QR code at the gate."], ["Can I add a seat?", "Sure, pick the event again and choose a seat next to yours."]],
  },
  {
    id: "sports", short: "Sports", name: "GameOn", icon: Trophy, word: "slot", game: true,
    hello: "Ready to play?", search: "Search sports", banner: ["Penalty shootout", "Tap here and score"],
    action: "Book slot", opt: { type: "chips", label: "Pick a slot", list: ["6 AM", "8 AM", "6 PM", "8 PM"] },
    stages: ["Slot booked", "Team invited", "Ground is ready", "Game over"],
    items: [
      { n: "Football Turf", s: "5 a side, floodlights", p: 1200, icon: Goal },
      { n: "Gaming Zone", s: "Console and VR", p: 350, icon: Gamepad2 },
      { n: "Fitness Class", s: "With a coach", p: 250, icon: Dumbbell },
      { n: "Weekend League", s: "Join with your team", p: 1500, icon: Medal },
    ],
    chat: [["Can I bring my team?", "Of course. Share the booking and everyone gets the details."], ["What if it rains?", "You can move the slot to another day for free."]],
  },
  {
    id: "homes", short: "Real Estate", name: "HomeKey", icon: House, word: "site visit", map: true,
    hello: "Find your next home", search: "Search homes", banner: ["Garden Villa", "See the monthly EMI first"],
    action: "Book site visit", opt: { type: "emi", label: "EMI calculator" },
    stages: ["Visit booked", "Agent assigned", "Agent on the way", "Visit complete"],
    items: [
      { n: "Garden Villa", s: "4 BHK with garden", p: 499, lakh: 95, icon: Castle },
      { n: "City Apartment", s: "2 BHK, 9th floor", p: 499, lakh: 48, icon: Building2 },
      { n: "Farm House", s: "Open land, 3 BHK", p: 499, lakh: 72, icon: Trees },
      { n: "Office Space", s: "Ready to move in", p: 499, lakh: 60, icon: Warehouse },
    ],
    chat: [["Is the price final?", "There is some room to talk. Your agent can share an offer."], ["Can I see it in 3D?", "Yes, the 3D tour opens from the property page."]],
  },
  {
    id: "food", short: "Food", name: "TastyGo", icon: UtensilsCrossed, word: "order", map: true,
    hello: "Hungry? Order now", search: "Search dishes", banner: ["Fresh pizza", "Hot at your door"],
    action: "Add and pay", opt: { type: "addons", label: "Make it yours", list: [["Extra cheese", 40], ["Spicy dip", 25], ["Cold drink", 50]] },
    stages: ["Order accepted", "Being prepared", "Rider on the way", "Delivered"],
    items: [
      { n: "Farmhouse Pizza", s: "Veggies and cheese", p: 299, icon: Pizza },
      { n: "Club Sandwich", s: "Toasted, with fries", p: 179, icon: Sandwich },
      { n: "Hot Soup Bowl", s: "Slow cooked", p: 149, icon: Soup },
      { n: "Iced Cooler", s: "Lemon and mint", p: 99, icon: CupSoda },
    ],
    chat: [["Where is my order?", "Open Activity to see the rider move on the map."], ["No onion please", "Done, I have told the kitchen."]],
  },
  {
    id: "social", short: "Social", name: "CircleUp", icon: Users, word: "membership", feed: true,
    hello: "Your people are here", search: "Search groups", banner: ["Photo Club", "New challenge is live"],
    action: "Join group", opt: { type: "chips", label: "Who can see you?", list: ["Everyone", "Members", "Only me"] },
    stages: ["Request sent", "You are in", "Say hello", "First post shared"],
    items: [
      { n: "Photo Club", s: "Golden hour challenge", p: 99, icon: Camera },
      { n: "Book Readers", s: "What are you reading?", p: 49, icon: BookOpen },
      { n: "Travel Buddies", s: "Weekend trip ideas", p: 99, icon: Plane },
      { n: "Art Corner", s: "Share a sketch today", p: 49, icon: Palette },
    ],
    chat: [["Hey, how are you?", "All good! Are you joining the photo walk?"], ["Can we video call?", "Sure, tap the camera at the top any time."]],
  },
];

export const rupee = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

/* Message that opens in the contact form */
export const brief = ({ app, name, platform, plan }) =>
  [
    "Hi Kodavvy, I want to build a mobile app.",
    app && `App type: ${app.short}`,
    name && `App name: ${name}`,
    platform && `Platform: ${platform === "ios" ? "iOS" : platform === "android" ? "Android" : platform}`,
    plan && `Plan: ${plan}`,
  ].filter(Boolean).join("\n");
