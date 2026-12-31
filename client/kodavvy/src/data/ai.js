import {
  SiClaude, SiFastapi, SiGithubcopilot, SiGmail, SiGooglecalendar, SiGooglegemini, SiGooglesheets, SiHubspot,
  SiHuggingface, SiLangchain, SiMeta, SiN8N, SiNodedotjs, SiOllama, SiOpenai, SiOpencv, SiPerplexity, SiPython,
  SiPytorch, SiRazorpay, SiReact, SiScikitlearn, SiShopify, SiSlack, SiTensorflow, SiWhatsapp, SiZoho,
} from "react-icons/si";
import {
  Activity, Bot, BrainCircuit, Cloud, Cpu, Database, Eye, FileSearch, FileText, Gauge, GitBranch, HeartPulse,
  Layers, LineChart, MessageCircle, Rocket, ScanSearch, ShieldAlert, Sparkles, Star, TrendingUp, Wand2, Wind,
  Workflow, Zap,
} from "lucide-react";

/* ---------- Models and apps ---------- */

export const models = [
  { id: "openai", icon: SiOpenai, title: "ChatGPT / OpenAI", good: "All-round chat, content, voice and image features.", fit: "Customer chat, content tools, voice assistants" },
  { id: "claude", icon: SiClaude, title: "Claude", good: "Long documents, careful writing, coding and agents that use tools.", fit: "Document work, AI agents, coding helpers" },
  { id: "gemini", icon: SiGooglegemini, title: "Google Gemini", good: "Text, images and video together, and works well with Google Cloud.", fit: "Photo and video understanding, Google Workspace" },
  { id: "llama", icon: SiMeta, title: "Meta Llama", good: "Open model that can run on your own server.", fit: "Private data, custom fine-tuning" },
  { id: "mistral", icon: Wind, title: "Mistral", good: "Light, fast models with open options.", fit: "Quick replies, sorting and tagging" },
  { id: "deepseek", icon: ScanSearch, title: "DeepSeek", good: "Reasoning and coding with open weights.", fit: "Step-by-step problems, high-volume jobs" },
  { id: "copilot", icon: SiGithubcopilot, title: "Microsoft Copilot", good: "AI inside the Microsoft tools your team already uses.", fit: "Office teams, internal helpers" },
  { id: "perplexity", icon: SiPerplexity, title: "Perplexity", good: "Answers from live web search, with sources.", fit: "Research, market and news tracking" },
  { id: "huggingface", icon: SiHuggingface, title: "Hugging Face", good: "A huge library of open models for special jobs.", fit: "Translation, tagging, speech, vision" },
  { id: "ollama", icon: SiOllama, title: "Ollama (local AI)", good: "Runs open models on your own machine, even offline.", fit: "Sensitive data that must not leave office" },
];

export const apps = [
  { id: "whatsapp", icon: SiWhatsapp, title: "WhatsApp", does: "Reply sent on WhatsApp" },
  { id: "gmail", icon: SiGmail, title: "Gmail", does: "Email draft ready in Gmail" },
  { id: "slack", icon: SiSlack, title: "Slack", does: "Team told on Slack" },
  { id: "sheets", icon: SiGooglesheets, title: "Sheets", does: "New row added in Sheets" },
  { id: "calendar", icon: SiGooglecalendar, title: "Calendar", does: "Meeting slot booked" },
  { id: "hubspot", icon: SiHubspot, title: "HubSpot", does: "Lead saved in HubSpot" },
  { id: "zoho", icon: SiZoho, title: "Zoho", does: "Zoho record updated" },
  { id: "shopify", icon: SiShopify, title: "Shopify", does: "Order checked in Shopify" },
  { id: "razorpay", icon: SiRazorpay, title: "Razorpay", does: "Payment link created" },
];

/* ---------- Hero: business problem -> AI plan ---------- */

export const plans = {
  support: { label: "Support", icon: MessageCircle, problem: "Customers ask the same questions all day", words: ["customer", "support", "chat", "question", "whatsapp", "reply", "query", "call"], build: "AI support assistant", does: "It answers common questions from your own FAQs and passes hard ones to your team.", parts: ["Your FAQs", "Chat widget", "Human handover"], first: "Collect your 20 most asked questions" },
  agent: { label: "AI agent", icon: Bot, problem: "My team forgets to follow up with leads", words: ["lead", "follow", "agent", "email", "task", "remind", "sales team", "meeting"], build: "Follow-up AI agent", does: "It reads new leads, writes a personal message, asks for your OK, then sends and logs it.", parts: ["Lead inbox", "Message writer", "Your approval"], first: "Pick one follow-up you do every day" },
  predict: { label: "Forecast", icon: TrendingUp, problem: "We never know how much stock to order", words: ["stock", "forecast", "predict", "demand", "inventory", "order", "season", "sale"], build: "Demand forecast model", does: "It learns from past sales and suggests how much of each item to order next.", parts: ["Sales history", "ML model", "Reorder alerts"], first: "Export your last 12 months of sales" },
  docs: { label: "Documents", icon: FileText, problem: "We type invoice details by hand", words: ["invoice", "document", "pdf", "bill", "type", "contract", "resume", "form", "paper", "data entry"], build: "Document reading AI", does: "It reads PDFs and photos, fills in the fields, and flags anything it is not sure about.", parts: ["File upload", "Field reader", "Review screen"], first: "Share 10 sample files with private data removed" },
  vision: { label: "Vision", icon: Eye, problem: "Checking product photos takes hours", words: ["photo", "image", "camera", "video", "defect", "quality", "picture"], build: "Computer vision checker", does: "It looks at each photo, marks what it finds, and sends doubtful ones to a person.", parts: ["Photo feed", "Detection model", "Doubt queue"], first: "Collect good and bad sample photos" },
  fraud: { label: "Fraud", icon: ShieldAlert, problem: "We get fake orders and payments", words: ["fraud", "fake", "payment", "risk", "scam", "return"], build: "Fraud detection system", does: "It scores each order for risk and holds only the unusual ones for a check.", parts: ["Order stream", "Risk score", "Hold and review"], first: "Mark past orders that turned out fake" },
  other: { label: "Other", icon: BrainCircuit, problem: "", words: [], build: "Custom AI workflow", does: "It takes over the repeated steps in this job and leaves the final decision to you.", parts: ["Your data", "AI step", "Your approval"], first: "Write down the steps you do today" },
};

export const heroGoals = ["support", "agent", "predict", "docs"];

export function planFor(text) {
  const said = text.toLowerCase();
  let best = "other";
  let top = 0;
  for (const [id, plan] of Object.entries(plans)) {
    const hits = plan.words.filter((word) => said.includes(word)).length;
    if (hits > top) { best = id; top = hits; }
  }
  return best;
}

/* ---------- The nine solutions ---------- */

export const solutions = [
  { id: "generate", icon: Sparkles, title: "Generative AI Apps", desc: "Build content generation systems using LLMs for automation." },
  { id: "predict", icon: LineChart, title: "Predictive Analytics", desc: "Forecast demand, behavior and market trends." },
  { id: "chatbot", icon: MessageCircle, title: "AI Chatbots", desc: "Human-like conversational assistants." },
  { id: "recommend", icon: Star, title: "Recommendation Engines", desc: "Personalized product & content suggestions." },
  { id: "vision", icon: Eye, title: "Computer Vision", desc: "Image recognition and object detection." },
  { id: "stream", icon: Activity, title: "Real-Time ML Systems", desc: "Analyze streaming data instantly." },
  { id: "fraud", icon: ShieldAlert, title: "Fraud Detection", desc: "AI based anomaly detection systems." },
  { id: "automate", icon: Workflow, title: "AI Automation", desc: "Automate workflows and operations." },
  { id: "decide", icon: GitBranch, title: "Decision Engines", desc: "Smart rule-based prediction models." },
];

export const projects = [
  { id: "resume", icon: FileSearch, title: "AI Resume Optimizer", desc: "GenAI powered ATS resume scoring & optimization." },
  { id: "health", icon: HeartPulse, title: "Predictive Health AI", desc: "ML based pregnancy & risk prediction engine." },
  { id: "sales", icon: TrendingUp, title: "Sales Forecast Intelligence", desc: "Demand prediction using time-series ML." },
  { id: "bot", icon: Bot, title: "Conversational AI Bot", desc: "Custom enterprise chatbot using GenAI API." },
];

/* ---------- Pipelines ---------- */

export const pipelines = {
  decision: {
    tab: "Decision intelligence",
    title: "AI Decision Intelligence System",
    layers: [
      { icon: Database, title: "User Data", state: "Incoming datasets are being analyzed", out: "Order #204: 12 shirts, new customer, Pune" },
      { icon: Cpu, title: "AI Processing", state: "Neural prediction models recalibrating", out: "Cleaned and matched with past orders" },
      { icon: TrendingUp, title: "Prediction Engine", state: "Optimization matrix processing", out: "Likely to order again within a month" },
      { icon: GitBranch, title: "Decision Layer", state: "Decision engine generating outcome", out: "Offer a repeat-order discount" },
      { icon: Zap, title: "Automation Output", state: "Automated execution pipeline responding", out: "WhatsApp offer waiting for your approval" },
    ],
  },
  genai: {
    tab: "Generative AI",
    title: "AI & Generative AI Development Solutions",
    layers: [
      { icon: Layers, title: "AI Data Ingestion", state: "Reading your files and pages", out: "Return policy PDF split into small parts" },
      { icon: BrainCircuit, title: "LLM Intelligence Layer", state: "Understanding the question", out: "Customer wants to return a worn shoe" },
      { icon: Wand2, title: "GenAI Processing", state: "Writing an answer from your data", out: "Reply drafted from the return policy" },
      { icon: Gauge, title: "Prediction Engine", state: "Checking how sure the answer is", out: "Policy covers this case clearly" },
      { icon: GitBranch, title: "Decision Automation", state: "Choosing the next step", out: "Safe to reply, no refund needed" },
      { icon: Rocket, title: "Autonomous Output", state: "Sending and saving the result", out: "Reply sent and saved in the chat history" },
    ],
  },
};

/* ---------- Agents ---------- */

export const agents = [
  { id: "sales", icon: TrendingUp, title: "Sales agent", desc: "Finds, writes to and tracks leads.", goal: "Follow up with new website leads", steps: [["Plan", "Split the goal into 4 small tasks"], ["Tool: CRM", "Found 3 leads with no reply yet"], ["Tool: Writer", "Wrote a personal message for each lead"]], ask: "Send these 3 messages?", yes: "3 messages sent and logged in the CRM", no: "Nothing sent. Drafts saved for you to edit" },
  { id: "support", icon: MessageCircle, title: "Support agent", desc: "Solves tickets with your data.", goal: "Clear the late delivery tickets", steps: [["Plan", "Group tickets by order status"], ["Tool: Orders", "2 of 5 parcels are stuck in transit"], ["Tool: Policy", "Policy allows a delivery fee refund"]], ask: "Refund the delivery fee on 2 orders?", yes: "2 refunds made and customers informed", no: "No refund made. Tickets passed to your team" },
  { id: "finance", icon: FileText, title: "Finance agent", desc: "Reads bills and chases payments.", goal: "Check this week's supplier bills", steps: [["Plan", "Read, match, then flag problems"], ["Tool: PDF reader", "Read 6 bills and their totals"], ["Tool: Accounts", "1 bill does not match its order"]], ask: "Hold the mismatched bill and approve 5?", yes: "5 approved, 1 held with a note", no: "All 6 kept waiting for your check" },
  { id: "hiring", icon: FileSearch, title: "Hiring agent", desc: "Sorts CVs and books interviews.", goal: "Shortlist for the React developer job", steps: [["Plan", "Compare each CV with your must-haves"], ["Tool: CV reader", "4 of 9 CVs meet every must-have"], ["Tool: Calendar", "Found 4 free slots this week"]], ask: "Invite these 4 people to interview?", yes: "4 invites sent, everyone else still in your list", no: "No invite sent. Shortlist saved for review" },
  { id: "research", icon: ScanSearch, title: "Research agent", desc: "Reads the web and reports back.", goal: "Compare 3 competitor price pages", steps: [["Plan", "Open, read, compare, summarise"], ["Tool: Browser", "Read 3 price pages"], ["Tool: Sheets", "Built one comparison table"]], ask: "Share the table with your team?", yes: "Table shared on Slack with source links", no: "Table kept private in your drive" },
];

/* ---------- Technology ---------- */

export const tech = [
  { id: "llm", title: "Models", items: [
    { name: "OpenAI API", icon: SiOpenai, about: "GPT models for chat, writing, voice and images inside your product." },
    { name: "Claude API", icon: SiClaude, about: "Claude models for long documents, coding and tool-using agents." },
    { name: "Google Gemini", icon: SiGooglegemini, about: "Models that read text, images, audio and video together." },
    { name: "HuggingFace", icon: SiHuggingface, about: "Open models for special jobs like translation and tagging." },
  ] },
  { id: "data", title: "Agents and knowledge", items: [
    { name: "LangChain", icon: SiLangchain, about: "Connects models, tools and memory into one app." },
    { name: "RAG Pipeline", icon: FileSearch, about: "The AI looks up your documents first, then answers from them." },
    { name: "Vector Databases", icon: Database, about: "Stores your content by meaning, so search finds the right part." },
    { name: "MCP tools", icon: Workflow, about: "A shared standard that lets AI agents use your apps safely." },
    { name: "n8n", icon: SiN8N, about: "Visual automations that your team can read and change." },
  ] },
  { id: "ml", title: "Machine learning", items: [
    { name: "TensorFlow", icon: SiTensorflow, about: "Trains deep learning models and runs them on web or mobile." },
    { name: "PyTorch", icon: SiPytorch, about: "Trains and fine-tunes custom neural networks." },
    { name: "Scikit-learn", icon: SiScikitlearn, about: "Fast, explainable models for tables of business data." },
    { name: "OpenCV", icon: SiOpencv, about: "Prepares and reads images and camera video." },
  ] },
  { id: "app", title: "App and cloud", items: [
    { name: "Python", icon: SiPython, about: "The main language behind our ML and data work." },
    { name: "FastAPI", icon: SiFastapi, about: "Turns a trained model into a quick, secure API." },
    { name: "Node.js", icon: SiNodedotjs, about: "Runs real-time servers, chat and integrations." },
    { name: "React", icon: SiReact, about: "Builds the screens your team and customers use." },
    { name: "Cloud AI", icon: Cloud, about: "Hosts and scales it all on the cloud you prefer." },
  ] },
];

/* ---------- Planner ---------- */

export const kinds = [
  { id: "generate", icon: Sparkles, title: "Generative AI app", say: "a generative AI app" },
  { id: "chatbot", icon: MessageCircle, title: "AI chatbot", say: "an AI chatbot" },
  { id: "agent", icon: Bot, title: "AI agent", say: "an AI agent" },
  { id: "ml", icon: LineChart, title: "ML / prediction", say: "a machine learning prediction system" },
  { id: "vision", icon: Eye, title: "Computer vision", say: "a computer vision system" },
  { id: "automate", icon: Workflow, title: "AI automation", say: "an AI automation" },
];

export const extras = ["Chat on website", "Voice", "Hindi + English", "Read documents", "Human approval", "Admin dashboard", "Reports", "Private / own server"];

export const stages = [
  ["idea", "Just an idea", "We help you find the one use that pays off first."],
  ["data", "I have data", "We check your data and tell you honestly what it can do."],
  ["live", "I have an app", "We add AI to it through an API, without a rebuild."],
];

export const start = { name: "", kind: "chatbot", model: "openai", apps: ["whatsapp", "sheets"], extras: ["Human approval"], stage: "idea" };

/* Hero goal -> planner kind */
export const kindOf = { support: "chatbot", agent: "agent", predict: "ml", docs: "automate", vision: "vision", fraud: "ml", other: "generate" };

export function aiBrief(dream) {
  const kind = kinds.find((k) => k.id === dream.kind);
  const model = models.find((m) => m.id === dream.model);
  const used = apps.filter((a) => dream.apps.includes(a.id)).map((a) => a.title);
  return [
    `Hi Kodavvy, I want to build ${kind.say}.`,
    dream.name.trim() && `Company / product name: ${dream.name.trim()}`,
    `AI model I like: ${model ? model.title : "Please suggest"}`,
    used.length > 0 && `Connect with: ${used.join(", ")}`,
    dream.extras.length > 0 && `Features: ${dream.extras.join(", ")}`,
    `Where I am: ${stages.find((s) => s[0] === dream.stage)[1]}`,
  ].filter(Boolean).join("\n");
}
