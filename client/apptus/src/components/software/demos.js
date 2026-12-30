import * as S from "./SaasDemos";
import * as A from "./AiDemos";
import * as D from "./SolutionDemos";

/* Which demo belongs to which card in data/software.js */
export const saasDemos = { subscription: S.Subscription, hr: S.Hr, booking: S.Booking, helpdesk: S.Helpdesk, learning: S.Learning, automation: S.Automation };
export const aiDemos = { docs: A.Docs, invoice: A.Invoice, agent: A.Agent, forecast: A.Forecast, vision: A.Vision, review: A.Review };
export const solutionDemos = { realtime: D.Realtime, enterprise: D.Enterprise, admin: D.Admin, customer: D.Customer, supply: D.Supply, analytics: D.Analytics, chain: D.Chain, market: D.Market, revenue: D.Revenue };
