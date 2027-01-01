// The page where a customer saves their next visit (recall.js), once it is open
// in a browser: today's dates, the right calendar for this phone, and what the
// customer sees after the tap. Nothing is sent and nothing is kept.

import { romeNow } from "./when.js";
import { recallHtml, ownMonth } from "./recall.js";

/** box: where the page's inside stands. v: the business. example(what): the note an example website shows instead. */
export function start(box, v, example) {
  const google = /Android/i.test(navigator.userAgent);
  let saved = null;
  const draw = () => (box.innerHTML = recallHtml(v, romeNow().date, { google, ready: true, saved }));
  draw();

  /** After the tap itself: the calendar opens first, then the page changes under it. */
  const turn = (next) =>
    setTimeout(() => {
      saved = next;
      draw();
      const h = box.querySelector("h1");
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      box.parentElement.scrollIntoView({ block: "nearest" });
    });

  box.addEventListener("click", (e) => {
    const el = e.target.closest("[data-what], [data-again], [data-back]");
    if (!el) return;
    if (v.demo && !("back" in el.dataset)) example("save");
    if ("back" in el.dataset) turn(null);
    else if (el.dataset.what) turn({ what: el.dataset.what, when: el.dataset.when });
  });

  // A month of their own: the button beside it saves that one.
  box.addEventListener("change", (e) => {
    const { month: what } = e.target.dataset;
    if (what) e.target.closest(".rc-pick").querySelector("[data-what]").outerHTML = ownMonth(v, romeNow().date, { what, when: e.target.value, google });
  });
}
