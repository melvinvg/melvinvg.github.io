// silent loops run only while they are on screen, and not at all when the visitor asks for less motion
if (!calm) {
  const seen = new IntersectionObserver(es => es.forEach(({target: v, isIntersecting}) => {
    clearTimeout(v.wait); if (!isIntersecting) return v.pause();
    v.wait = setTimeout(() => { v.src ||= v.dataset.loop; v.play().catch(() => {}); }, 200);   // a jump to a category flies past all the others: without the wait it fetched 80 loops
  }), {rootMargin: "120px"});
  all("[data-loop]").forEach(v => seen.observe(v));
}

// the player
const box = $("#player"), film = $("#p-video"), parts = $("#p-parts");
let loops = [];   // the loops behind the player rest while it is open
const photo = $("#p-photo"); let list = [], at = 0;
function show(id) {
  at = list.findIndex(t => t[0] === id); const still = id.startsWith("photo/"); photo.hidden = !still; film.hidden = still;
  if (still) { photo.src = `${id}.jpg`; photo.alt = `${$("#p-name").textContent}, picture ${at + 1}`; return; }
  film.src = `media/${id}.mp4`; film.play().catch(() => {}); [...parts.children].forEach(b => b.setAttribute("aria-pressed", b.value === id));
}
const step = n => show(list[(at + n + list.length) % list.length][0]);
function open(id) {
  const [name, tiles] = STAGES.find(([, t]) => t.some(x => x[0] === id)), still = id.startsWith("photo/"); list = tiles; $("#p-name").textContent = name;
  const button = (text, value, go) => { const b = document.createElement("button"); b.type = "button"; b.value = value; b.textContent = text; b.onclick = go; return b; };
  if (still) parts.replaceChildren(button("Previous", "", () => step(-1)), button("Next", "", () => step(1)));
  else parts.replaceChildren(...(tiles.length > 1 ? tiles : []).map(([key, title]) => button(title, key, () => show(key))));
  loops.push(...[...all("[data-loop]")].filter(v => !v.paused)); loops.forEach(v => v.pause()); box.showModal(); show(id); $("#p-parts [aria-pressed=true]")?.scrollIntoView({block: "nearest", inline: "center"});
}
box.addEventListener("keydown", e => { if (!photo.hidden && /^Arrow(Left|Right)$/.test(e.key)) step(e.key === "ArrowLeft" ? -1 : 1); });
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); if (e.target === box) box.close(); });
$("#p-close").onclick = () => box.close();
box.addEventListener("close", () => { if (box.open) return; film.removeAttribute("src"); film.load(); loops.forEach(v => v.play().catch(() => {})); loops = []; });   // open again already = keep the new video
