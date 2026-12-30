export const money = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const count = (cart = {}) => Object.values(cart).reduce((a, b) => a + b, 0);

/* The next working days, from the visitor's own calendar */
export const nextDays = (n = 5) => {
  const out = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push({ day: d.toLocaleDateString("en-GB", { weekday: "short" }), date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) });
  }
  return out;
};

export const emi = (amount, years, rate) => {
  const r = rate / 1200;
  const n = years * 12;
  return (amount * r * (1 + r) ** n) / ((1 + r) ** n - 1);
};

export const randomSpot = (n) => Math.floor(Math.random() * n);
