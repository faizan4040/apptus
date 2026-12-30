/* Class names shared by the demos on /software */
export const lime = "btn-press clay-lime inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold disabled:cursor-default disabled:opacity-50";
export const ghost = "btn-press clay-inset inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white disabled:cursor-default disabled:opacity-50";
export const field = "clay-inset w-full min-w-0 rounded-2xl px-4 py-3 text-white outline-none placeholder:text-[#A3A3A3] focus-visible:ring-2 focus-visible:ring-[#B7F63B]";
export const chip = (on) => `btn-press cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold ${on ? "clay-lime" : "clay-inset text-white"}`;
export const mut = "text-[#A3A3A3]";
export const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
