// the professional page: works.js as an exhibition on paper. The frame at the top opens from 9:16 to 16:9 while you scroll, the table of contents plays one cut per category, and every work is shown whole: nothing runs off the side of the window
const phone = matchMedia("(max-width: 860px)");
const video = ([id, title, shape = "9/16"]) => `<li style="--r:${ratio(shape).toFixed(4)}"><button type="button" data-open="${id}"><span class="shot"><video muted loop playsinline preload="none" data-poster="preview/${id}.jpg" data-loop="preview/${id}.mp4" aria-hidden="true"></video></span><b>${esc(title)}</b><small><i>${shape.replace("/", ":")}</i><i>${LENGTH[id]}</i></small></button></li>`;
const row = tiles => `<ul class="row" style="--sum:${tiles.reduce((n, t) => n + ratio(t[2]), 0).toFixed(3)};--n:${tiles.length}">${tiles.map(video).join("")}</ul>`;
const wall = ([part, key]) => `<p class="set">${esc(part)}</p><ul class="wall">${PHOTOS[key].map((r, n) => `<li style="--r:${r}"><button type="button" data-open="photo/${key}-${n + 1}"><span class="shot"><img src="photo/${key}-${n + 1}.jpg" loading="lazy" alt="${esc(part)}, picture ${n + 1}"></span></button></li>`).join("")}</ul>`;
const wide = t => t[2] === WIDE, pairs = tiles => tiles.flatMap((t, i) => i % 2 ? [] : [tiles.slice(i, i + 2)]);
const inside = w => {
  const tiles = w.stages[0].slice(2).flat();
  if (w.stages.length === 1 && tiles.filter(wide).length * 2 >= tiles.length) return `<ul class="spread">${tiles.map(video).join("")}</ul>`;   // mostly widescreen: hung with air around it
  return w.stages.map(([name, who, ...rows]) => `
    <div class="part"${name ? ` id="${w.id}-${slug(name)}"` : ""}>
      <div class="note">${name ? `<h3>${esc(label(w, name))}</h3>` : ""}${who ? `<p>${esc(who)}</p>` : ""}</div>
      <div>${isWall(rows[0]) ? rows.map(wall).join("") : (rows.flat().every(wide) ? pairs(rows.flat()) : rows).map(row).join("")}</div>
    </div>`).join("");
};
$("#toc").innerHTML = WORLDS.map(w => `<li><a href="#${w.id}">${esc(w.name)}</a></li>`).join("");
$("#work").innerHTML = WORLDS.map(w => `
  <section class="cat" id="${w.id}">
    <div class="grid head"><div><h2>${esc(w.name)}</h2>${w.who ? `<p>${esc(w.who)}</p>` : ""}</div>${w.logo ? `<img src="img/ink-${w.id}.png" alt="">` : ""}${partLinks(w) && `<p class="jump">${partLinks(w)}</p>`}</div>${inside(w)}
    <p class="back"><a class="btn" href="#toc">Back to all categories</a></p>
  </section>`).join("");

// the frame that opens: upright beside the headline on a laptop, lying down below it on a phone. The footage stays in the middle of the opening
const hero = $(".hero"), pane = $(".pane"), lead = $("#lead");
const FORMATS = [[.68, "9:16", "1080 × 1920"], [.9, "4:5", "1080 × 1350"], [1.16, "1:1", "1080 × 1080"], [1.55, "4:3", "1440 × 1080"], [99, "16:9", "1920 × 1080"]];
lead.poster = `img/${phone.matches ? "tall" : "open"}.jpg`; lead.dataset.loop = `img/${phone.matches ? "tall" : "open"}.mp4`;
// a cover is fetched when its video comes near, the rest once the opening film has enough: all 85 at once held the film up for seconds on a first visit
const cover = v => { v.poster = v.dataset.poster; covers.unobserve(v); }, covers = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && cover(e.target)), {rootMargin: "1500px"});
all("[data-poster]").forEach(v => covers.observe(v)); lead.addEventListener("canplaythrough", () => all("[data-poster]").forEach(cover), {once: true});
const aperture = () => {
  const small = phone.matches, box = (small ? $(".track") : hero).getBoundingClientRect(), W = pane.offsetWidth, H = pane.offsetHeight;
  const t = calm ? 1 : Math.min(1, Math.max(0, ((small ? 116 : 0) - box.top) / (small ? (box.height - H) * .75 : box.height - innerHeight * 1.3))), q = 1 - t * t * (3 - 2 * t);
  const w = small ? W : H * .84 * 9 / 16, h = small ? W * 9 / 16 : H * .84, x = small ? 0 : innerWidth * .24, left = q * ((W - w) / 2 + x), right = q * ((W - w) / 2 - x), low = q * (H - h);
  pane.style.clipPath = `inset(0 ${right}px ${low}px ${left}px)`; lead.style.transform = `translate(${q * x}px, ${small ? -q * H * .2 : 0}px)`;
  $(".rule").style.left = `${left}px`; $(".rule").style.right = `${right}px`; hero.style.setProperty("--p", 1 - q);
  const [, name, size] = FORMATS.find(([max]) => (W - left - right) / (H - low) < max); $("#format").textContent = `${name}  ${size}`; $(".say").inert = !small && !calm && q < .6; $(".frame figcaption").inert = q > .2;
};

// the index plays one cut per category (img/index.mp4, website-media.py films); pointing at a row holds the reel there
const reel = $("#reel"), rows = [...all("#toc li")], peek = $("#peek"); let cue = -1, hold = -1;
const follow = () => {
  const len = reel.duration / rows.length, t = reel.currentTime, n = hold >= 0 ? hold : Math.min(rows.length - 1, Math.floor(t / len) || 0);
  if (hold >= 0 && len && !reel.seeking && (t < hold * len || t > (hold + 1) * len - .1)) reel.currentTime = hold * len + .02;   // turns back just before the next cut would show
  if (n !== cue) { cue = n; rows.forEach((li, i) => li.classList.toggle("on", i === n)); const w = WORLDS[n]; peek.href = `#${w.id}`; peek.querySelector("b").textContent = w.name; peek.querySelector("span").textContent = w.stages.map(([name]) => name).join(", "); }
  if (!reel.paused) requestAnimationFrame(follow);
};
reel.addEventListener("play", follow); follow();
rows.forEach((li, i) => { for (const e of ["pointerenter", "focusin"]) li.addEventListener(e, () => { hold = i; follow(); }); for (const e of ["pointerleave", "focusout"]) li.addEventListener(e, () => { hold = -1; }); });

// the header names the category you are in
const cats = [...all(".cat")], now = $("#now");
const place = () => {
  aperture();
  const n = cats.findLastIndex(c => c.getBoundingClientRect().top < innerHeight * .4), out = n < 0 || $("#contact").getBoundingClientRect().top < innerHeight * .4;
  if (now.hidden !== out) now.hidden = out; const text = out ? "" : WORLDS[n].name; if (now.textContent !== text) now.textContent = text;
};
addEventListener("scroll", place, {passive: true}); addEventListener("resize", place); place();

// the end: "Contact me" comes up letter by letter, then the two words open like doors with him between them. Starts again every time it comes into view
const end = $(".end"); let letter = 0;
all(".meet span").forEach(word => word.innerHTML = [...word.textContent].map(c => `<i style="--i:${letter++}">${c}</i>`).join(""));
if (!calm) { end.classList.add("shut"); new IntersectionObserver(es => { const r = es.at(-1).intersectionRatio; if (!r || r > .4) end.classList.toggle("shut", !r); }, {threshold: [0, .4, .5]}).observe($(".meet")); }
