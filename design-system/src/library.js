// Template library only: keep each component's HTML before other scripts change it.
{
  const box = document.getElementById("htmlbox"), text = document.getElementById("htmltext");
  document.querySelectorAll(".comp").forEach((c) => {
    const h = c.querySelector("h3");
    const html = [...c.children].slice(2).map((e) => e.outerHTML).join("\n");
    const b = document.createElement("button");
    b.className = "get"; b.type = "button"; b.textContent = "Copy HTML";
    b.setAttribute("aria-label", "Copy HTML: " + h.firstChild.textContent.trim());
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(html); b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy HTML"), 1800); }
      catch { text.value = html; box.showModal(); text.select(); }
    };
    h.before(b);
  });
}
//SPLIT
{
  const mark = () => {
    let sec = sections[0], comp = null;
    sections.forEach((e) => { if (e.getBoundingClientRect().top <= 125) sec = e; });
    all(".comp").forEach((e) => { if (e.getBoundingClientRect().top <= 125) comp = e; });
    all(".chapters li").forEach((li) => li.classList.toggle("now", li.querySelector(".ch").hash === "#" + sec.id));
    all(".links2 a").forEach((a) => a.classList.toggle("at", !!comp && sec.contains(comp) && a.hash === "#" + comp.id));
    follow(one("#rail .links2 .at"));
  };
  addEventListener("scroll", mark, { passive: true }); mark();
}
