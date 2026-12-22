"use strict";
const one = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const compact = matchMedia("(max-width:1099px)");
const sections = all("main section");
const rail = one("#links");
const headings = [...sections];
rail.replaceChildren(); // build.py writes the same links for readers without scripts
all("main table").forEach((t) => {
  if (t.closest(".scroll")) return;
  const box = document.createElement("div");
  box.className = "scroll";
  t.before(box);
  box.append(t);
});
// A wide table or a long line of code can be scrolled with the keyboard.
function scrollable() {
  all("main .scroll, main pre").forEach((e) => {
    if (e.scrollWidth > e.clientWidth + 1) e.tabIndex = 0;
    else e.removeAttribute("tabindex");
  });
}
addEventListener("resize", scrollable);
document.fonts.ready.then(scrollable);
scrollable();
// Keep the current item in sight when the contents list is longer than the screen.
let followed = null;
function follow(a) {
  const box = a?.closest("#rail nav");
  if (!box || a === followed) return;
  followed = a;
  const r = a.getBoundingClientRect(), b = box.getBoundingClientRect();
  if (r.top < b.top + 40 || r.bottom > b.bottom - 40) box.scrollTop += r.top - b.top - b.height / 2;
}
headings.forEach((s, i) => {
  const a = document.createElement("a");
  a.href = "#" + s.id;
  a.textContent = s.querySelector("h2").textContent;
  rail.append(a);
});
const drawer = one("#drawer");
drawer.append(one("#rail nav").cloneNode(true));
drawer.querySelector("nav").before(Object.assign(one(".site").cloneNode(true), { className: "site-in-menu" }));
drawer.querySelector("#links").className = "links";
drawer.querySelector(".links").removeAttribute("id");
one("#menu").onclick = () => {
  drawer.showModal();
  drawer.querySelector("[aria-current=location]")?.scrollIntoView({ block: "nearest" });
};
drawer.onclick = (e) => {
  if (e.target.closest("a")) drawer.close();
};
function position() {
  const remaining = document.documentElement.scrollHeight - innerHeight;
  one("#progress").style.width =
    Math.min(100, (100 * scrollY) / Math.max(1, remaining)) + "%";
  let active =
    headings.filter((s) => s.getBoundingClientRect().top <= 125).pop() ||
    headings[0];
  if (remaining > 0 && scrollY >= remaining - 2) active = headings.at(-1);
  all(".chapters a").forEach((a) => {
    if (a.hash === "#" + active.id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
  follow(one("#rail #links [aria-current]"));
}
addEventListener("scroll", position, { passive: true });
new ResizeObserver(position).observe(document.body);
position();

// One linked pair per row. The DOM order stays text first at all widths.
const pairs = all(".anchor").map((anchor, i) => {
  const note = anchor.closest(".row").querySelector(".note[data-key]");
  const back = note.querySelector("button");
  const number = String(i + 1);
  const sup = document.createElement("sup");
  sup.textContent = number;
  anchor.append(sup);
  const label = anchor.getAttribute("aria-label");
  if (label) anchor.setAttribute("aria-label", number + ". " + label);
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = number;
  back.prepend(badge);
  note.id = "note-" + note.dataset.key;
  anchor.setAttribute("aria-controls", note.id);
  anchor.setAttribute("aria-describedby", note.id);
  return { anchor, note, back, over: false };
});
let pinned = null;
function show() {
  pairs.forEach((p) => {
    const on = p === pinned;
    p.note.classList.toggle("locked", on);
    for (const el of [p.note, p.anchor])
      el.classList.toggle("hot", on || p.over);
    p.anchor.setAttribute("aria-pressed", on);
    p.back.setAttribute("aria-pressed", on);
    if (compact.matches) p.anchor.setAttribute("aria-expanded", on);
    else p.anchor.removeAttribute("aria-expanded");
  });
}
pairs.forEach((p) => {
  for (const el of [p.note, p.anchor]) {
    const hover = (state) => {
      p.over = state;
      show();
    };
    el.onmouseenter = () => hover(true);
    el.onmouseleave = () => hover(false);
    el.addEventListener("focusin", () => hover(true));
    el.addEventListener("focusout", () => hover(false));
  }
  p.anchor.onclick = () => {
    pinned = pinned === p ? null : p;
    p.over = false;
    show();
  };
  p.back.onclick = () => {
    pinned = pinned === p ? null : p;
    if (compact.matches) p.anchor.focus();
    p.over = false;
    show();
  };
});
compact.addEventListener("change", show);
show();
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !one("dialog[open]")) {
    if (pinned?.note.contains(document.activeElement)) pinned.anchor.focus();
    pinned = null;
    pairs.forEach((p) => (p.over = false));
    show();
  }
});
one("#focus").onclick = function () {
  const state = document.body.classList.toggle("focus");
  this.setAttribute("aria-pressed", state);
  pairs.forEach((p) => {
    p.anchor.disabled = state;
    if (state) p.anchor.removeAttribute("aria-describedby");
    else p.anchor.setAttribute("aria-describedby", p.note.id);
  });
  pinned = null;
  show();
};
one("#print").onclick = () => window.print();
let opened = [];
addEventListener("beforeprint", () => {
  opened = all("details:not([open])");
  opened.forEach((d) => (d.open = true));
});
addEventListener("afterprint", () => opened.forEach((d) => (d.open = false)));

// Search this lesson, including the contents of collapsed examples.
const finder = one("#finder"),
  query = one("#query"),
  results = one("#results");
const norm = (s) =>
  s.toLowerCase().replaceAll("−", "-").replace(/\s+/g, " ").trim();
function search() {
  results.replaceChildren();
  const no = getComputedStyle(document.body).getPropertyValue("--no").replace(/["'\s]/g, "");
  sections.forEach((s, i) => {
    const label = no ? no + (i + 1) + " " : "";
    const text = norm(label + s.textContent + " " + (s.dataset.aliases || ""));
    const key = norm(query.value),
      at = text.indexOf(key);
    if (at < 0) return;
    const a = document.createElement("a");
    a.href = "#" + s.id;
    a.textContent = label + rail.children[i].textContent;
    if (key) {
      const desc = document.createElement("small");
      desc.textContent = text.slice(Math.max(0, at - 24), at + 50);
      a.append(desc);
    }
    a.onclick = () => finder.close();
    results.append(a);
  });
  if (!results.children.length)
    results.textContent = "No matching section. Try a shorter phrase.";
}
query.oninput = search;
one("#search").onclick = () => {
  search();
  finder.showModal();
  query.focus();
};
all("[data-copy]").forEach(
  (b) =>
    (b.onclick = async () => {
      const code = document.getElementById(b.dataset.copy),
        original = b.textContent;
      try {
        await navigator.clipboard.writeText(code.textContent);
        b.textContent = "Copied";
      } catch {
        const r = document.createRange();
        r.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
        b.textContent = "Selected · use Copy";
      }
      setTimeout(() => (b.textContent = original), 2000);
    }),
);
all("[data-walk]").forEach((box) => {
  const tokens = box.querySelectorAll(".token");
  tokens.forEach(
    (t) =>
      (t.onclick = () => {
        tokens.forEach((other) =>
          other.setAttribute("aria-pressed", other === t),
        );
        box.querySelector(".explain").textContent = t.dataset.explain;
      }),
  );
  tokens[0]?.click();
});
