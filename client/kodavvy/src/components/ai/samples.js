export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
export const copyTypes = ["Product text", "Email", "Social post"];
export const copyTones = ["Friendly", "Professional", "Bold"];
const drafts = {
  "Product text": {
    Friendly: "Meet your new everyday favourite from {name}. It is easy to use, made to last and ready the moment you open the box. Try it once and see how simple your day can feel.",
    Professional: "{name} presents a dependable solution built for daily use. Clear design, consistent quality and responsive support help your team get more done with less effort.",
    Bold: "Stop settling. {name} built this for people who want it done right. Strong design. Zero fuss. Your next move starts here.",
  },
  Email: {
    Friendly: "Hi there, thank you for checking out {name}! We noticed you left something behind, so we saved it for you. Have a question? Just reply and a real person will help.",
    Professional: "Dear customer, thank you for your interest in {name}. Your selection is still available. Please reply to this email if you would like a quotation or a short call with our team.",
    Bold: "Your cart is waiting. So are we. Come back to {name}, finish in two clicks and get moving today.",
  },
  "Social post": {
    Friendly: "Small team, big smiles. Here is a peek at what we are making at {name} this week. Tell us in the comments which one you would pick!",
    Professional: "At {name}, we start with the problem, not the product. Here are three questions we ask before every project begins. Which one would you add?",
    Bold: "Good enough is not good enough. {name} is raising the bar this season. Watch this space.",
  },
};
export const copyFor = (type, tone, name) => drafts[type][tone].replace("{name}", name);

export const chatLangs = ["English", "Hindi", "Hinglish"];
export const chatQuestions = [
  {
    id: "time",
    ask: { English: "When are you open?", Hindi: "आप कब खुलते हैं?", Hinglish: "Aap kab open hote ho?" },
    answer: {
      English: "{name} is open Monday to Saturday, 10 am to 7 pm.",
      Hindi: "{name} सोमवार से शनिवार, सुबह 10 से शाम 7 बजे तक खुला है।",
      Hinglish: "{name} Monday se Saturday, subah 10 se shaam 7 baje tak open hai.",
    },
  },
  {
    id: "order",
    ask: { English: "Where is my order?", Hindi: "मेरा ऑर्डर कहाँ है?", Hinglish: "Mera order kahan hai?" },
    answer: {
      English: "Your order left our store today and should reach you tomorrow.",
      Hindi: "आपका ऑर्डर आज निकल चुका है और कल तक पहुँच जाना चाहिए।",
      Hinglish: "Aapka order aaj nikal gaya hai, kal tak pahunch jana chahiye.",
    },
  },
  {
    id: "human",
    ask: { English: "Talk to a person", Hindi: "किसी व्यक्ति से बात करनी है", Hinglish: "Kisi insaan se baat karni hai" },
    answer: {
      English: "Sure. I am passing this chat to our team with everything you told me.",
      Hindi: "ज़रूर। मैं यह चैट पूरी जानकारी के साथ हमारी टीम को दे रहा हूँ।",
      Hinglish: "Zaroor. Main ye chat poori detail ke saath hamari team ko de raha hoon.",
    },
  },
];

export const products = [
  { id: "shoes", title: "Running shoes", tags: ["fitness", "outdoor"] },
  { id: "watch", title: "Smart watch", tags: ["fitness", "tech"] },
  { id: "bottle", title: "Steel bottle", tags: ["fitness", "outdoor", "daily"] },
  { id: "tent", title: "Light tent", tags: ["outdoor", "travel"] },
  { id: "buds", title: "Earbuds", tags: ["tech", "music", "daily"] },
  { id: "bag", title: "Backpack", tags: ["travel", "daily", "outdoor"] },
  { id: "speaker", title: "Mini speaker", tags: ["music", "tech"] },
  { id: "mat", title: "Yoga mat", tags: ["fitness", "home"] },
];

const spot = (id, kind, x, row, sure) => {
  const [w, h] = kind === "bottle" ? [32, 70] : kind === "box" ? [54, 52] : [58, 60];
  return { id, kind, x, y: (row ? 192 : 96) - h, w, h, sure };
};
export const shelf = [
  spot("a", "bottle", 24, 0, 97), spot("b", "bottle", 78, 0, 94), spot("c", "gap", 140, 0, 81), spot("d", "box", 226, 0, 92), spot("e", "bottle", 318, 0, 58),
  spot("f", "box", 24, 1, 95), spot("g", "box", 108, 1, 73), spot("h", "bottle", 196, 1, 96), spot("i", "bottle", 252, 1, 88), spot("j", "box", 314, 1, 47),
];

export const flowSteps = [
  { id: "read", title: "Read the invoice", desc: "AI picks out number, date and amount", done: "INV-204, 12 June, ₹18,400" },
  { id: "match", title: "Match the order", desc: "Compare with the purchase order", done: "Matches purchase order PO-88" },
  { id: "sheet", title: "Update the sheet", desc: "Add a row in Google Sheets", done: "New row added" },
  { id: "ask", title: "Ask for approval", desc: "Send a message to the manager", done: "Approval request sent" },
];
