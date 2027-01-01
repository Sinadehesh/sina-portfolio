import { hubPath } from "@/lib/fatto-trades";

/* Which shop opens or closes: the one that was tapped, or the one whose page somebody comes back from. It
   stays lifted until the other page is there. Any other step, such as changing language, turns nothing.
   Whoever goes back from further down has left the top behind: then the whole screen takes its colour and closes. */
const SCRIPT = `(function(d){
var hubs=${JSON.stringify(Object.values(hubPath))},n=window.navigation,path=function(u){return u?new URL(u,location.href).pathname:""};
function mark(p){var hit=false;d.querySelectorAll(".st-shop a").forEach(function(a){var on=a.pathname===p;if(on)hit=true;a.toggleAttribute("data-turn",on)});return hit}
function rest(){mark("")}
function near(){d.documentElement.removeAttribute("data-far");d.querySelectorAll(".tr-curtain").forEach(function(c){c.remove()})}
function far(p){var top=d.getElementById("opening"),who=d.querySelector(".tr-giant")||top;if(!top||hubs.indexOf(p)<0||who.getBoundingClientRect().bottom>90)return;
var c=d.createElement("i");c.className="tr-curtain";c.style.background=d.querySelector("meta[name=theme-color]").content;top.parentNode.append(c);d.documentElement.setAttribute("data-far","")}
addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".st-shop a");if(a)mark(a.pathname)});
addEventListener("pageswap",function(e){if(e.viewTransition&&e.activation){var to=path(e.activation.entry.url);mark(to);far(to)}});
addEventListener("pageshow",function(e){if(e.persisted){near();setTimeout(rest,600)}});
addEventListener("pagereveal",function(e){near();var t=e.viewTransition,a=n&&n.activation,from=path(a?a.from&&a.from.url:d.referrer),street=d.querySelector(".st-street");if(!t)return;
if(street?(a?mark(from):street.querySelector("[data-turn]")):hubs.indexOf(from)>=0&&scrollY<innerHeight){d.documentElement.setAttribute("data-turned","");if(street)t.finished.then(rest)}else{t.ready.catch(function(){});t.skipTransition()}})
})(document)`;

/* The page somebody is about to open starts loading while the finger is still on it. */
const AHEAD = JSON.stringify({ prefetch: [{ where: { selector_matches: ".st-shop a" }, eagerness: "moderate" }] });

/**
 * The shop you tap opens and becomes its page, with the same owner in it; going back closes it again. The
 * links are ordinary links and the browser does the rest (turn.css). Where a browser can't, or somebody
 * asked for less motion, the page simply loads. The rule has to stand in the head of both pages.
 */
export default function Turn() {
  return (
    <>
      <style href="fatto-turn" precedence="fatto-turn">{"@view-transition{navigation:auto}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}"}</style>
      <link rel="expect" href="#opening" blocking="render" />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <script type="speculationrules" dangerouslySetInnerHTML={{ __html: AHEAD }} />
    </>
  );
}
