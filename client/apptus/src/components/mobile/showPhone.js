/* On phones and tablets the demo can be off screen: bring it into view after a card is tapped.
   Waits a frame so the new demo is measured. A demo taller than the screen shows from its top. */
export default function showPhone(e) {
  if (window.innerWidth >= 1024) return;
  const stage = e.currentTarget.closest("section")?.querySelector("[data-stage]");
  if (!stage) return;
  requestAnimationFrame(() => {
    const tall = stage.offsetHeight > window.innerHeight - 180;
    stage.scrollIntoView({ behavior: "smooth", block: tall ? "start" : "center" });
  });
}
