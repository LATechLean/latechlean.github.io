// Steps through the proof on the homepage. Markup: _includes/live-proof.html.
document.querySelectorAll("[data-live-proof]").forEach((root) => {
  const lines = [...root.querySelectorAll(".proof__line")];
  const states = [...root.querySelectorAll(".proof__state")];
  const back = root.querySelector("[data-back]");
  const next = root.querySelector("[data-next]");
  const last = lines.length - 1;
  let current = lines.findIndex((line) => line.getAttribute("aria-pressed") === "true");

  const show = (i) => {
    current = i;
    lines.forEach((line, k) => line.setAttribute("aria-pressed", String(k === i)));
    states.forEach((state, k) => { state.hidden = k !== i; });
    next.textContent = i === last ? "Start over" : "Next step";
  };

  lines.forEach((line, i) => line.addEventListener("click", () => show(i)));
  back.addEventListener("click", () => show(Math.max(0, current - 1)));
  next.addEventListener("click", () => show(current === last ? 0 : current + 1));
  root.querySelector(".proof__controls").hidden = false;
});
