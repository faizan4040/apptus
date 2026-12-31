/* A tiny logistic regression with curved borders. Runs in the browser. */

const parts = (x, y) => {
  const a = x * 2 - 1;
  const b = y * 2 - 1;
  return [1, a, b, a * a, b * b, a * b];
};

export const fresh = () => [0, 0, 0, 0, 0, 0];

export function score(w, x, y) {
  const sum = parts(x, y).reduce((total, f, i) => total + f * w[i], 0);
  return 1 / (1 + Math.exp(-sum));
}

export function learn(start, dots, rounds) {
  const w = [...start];
  for (let r = 0; r < rounds; r++) {
    const step = [0, 0, 0, 0, 0, 0];
    for (const [x, y, k] of dots) {
      const miss = k - score(w, x, y);
      parts(x, y).forEach((f, i) => { step[i] += f * miss; });
    }
    for (let i = 0; i < w.length; i++) w[i] += (step[i] / dots.length) * 0.9;
  }
  return w;
}

/* [x, y, group] with y = 0 at the top */
export const cases = [
  {
    id: "buy", title: "Who will buy?", yes: "Bought", no: "Did not buy", x: "time on site", y: "pages opened",
    dots: [[0.62, 0.3, 1], [0.75, 0.22, 1], [0.84, 0.36, 1], [0.7, 0.44, 1], [0.9, 0.18, 1], [0.55, 0.2, 1], [0.8, 0.52, 1], [0.15, 0.8, 0], [0.28, 0.7, 0], [0.2, 0.58, 0], [0.38, 0.84, 0], [0.46, 0.66, 0], [0.12, 0.42, 0], [0.55, 0.78, 0]],
  },
  {
    id: "machine", title: "Is the machine healthy?", yes: "Healthy", no: "Needs repair", x: "temperature", y: "vibration",
    dots: [[0.45, 0.5, 1], [0.55, 0.42, 1], [0.5, 0.6, 1], [0.4, 0.4, 1], [0.6, 0.56, 1], [0.48, 0.34, 1], [0.12, 0.2, 0], [0.88, 0.18, 0], [0.9, 0.55, 0], [0.82, 0.86, 0], [0.5, 0.92, 0], [0.14, 0.84, 0], [0.08, 0.5, 0], [0.5, 0.07, 0]],
  },
  {
    id: "risk", title: "Is the order risky?", yes: "Safe", no: "Risky", x: "order value", y: "past orders",
    dots: [[0.2, 0.3, 1], [0.35, 0.2, 1], [0.5, 0.25, 1], [0.15, 0.55, 1], [0.3, 0.48, 1], [0.7, 0.15, 1], [0.12, 0.76, 1], [0.6, 0.75, 0], [0.75, 0.6, 0], [0.88, 0.8, 0], [0.5, 0.9, 0], [0.9, 0.48, 0], [0.7, 0.86, 0], [0.42, 0.8, 0]],
  },
];
