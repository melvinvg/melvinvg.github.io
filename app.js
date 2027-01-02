// the 8-bit page: table of contents, category bar, worlds and the final boss
$("#toc").innerHTML = WORLDS.map(w => `<li><a href="#${w.id}">${esc(w.name)}</a></li>`).join("");
$("nav").innerHTML = [["about", "About"], ["contents", "My work"], ...WORLDS.map(w => [w.id, w.name]), ["contact", "Contact"]].map(([id, name]) => `<a href="#${id}">${esc(name)}</a>`).join("");
$("#work").innerHTML = WORLDS.map((w, i) => `
  <div class="floor" style="--k:url(img/blk${w.floor}.png);${i ? `--over:${WORLDS[i - 1].end};--wall:url(img/wall${WORLDS[i - 1].wall}.png)` : ""}" aria-hidden="true"><i class="hero" style="--g:url(img/${w.hero}-jump.png)"></i></div>
  <section class="world" id="${w.id}" style="--sky:url(img/sky-${w.id}.png);--wall:url(img/wall${w.wall}.png)"><div class="in">
    ${w.logo ? `<img class="px logo" src="img/${w.logo}.png" alt="">` : ""}<h2>${esc(w.name)}</h2>${w.who ? `<p class="who">${esc(w.who)}</p>` : ""}
    ${partLinks(w) || w.photos ? `<p class="jump">${partLinks(w)}${w.photos ? `<a href="#photos-${w.photos}">See the photos</a>` : ""}</p>` : ""}
    ${w.stages.map(([name, who, ...rows]) => `
    <div class="stage" id="${w.id}-${slug(name)}">${name ? `<h3>${esc(label(w, name))}</h3>` : ""}${who ? `<p>${esc(who)}</p>` : ""}
      ${rows.map(row => isWall(row) ? photoWall(row) : videoRow(row)).join("")}
    </div>`).join("")}
    <p class="back"><a href="#toc">Back to all categories</a></p>
  </div></section>`).join("");

// the category bar shows where you are
const here = new IntersectionObserver(es => es.forEach(e => {
  const a = $(`nav a[href="#${e.target.id}"]`);
  if (!e.isIntersecting) return a.removeAttribute("aria-current");
  a.setAttribute("aria-current", "true"); a.parentNode.scrollTo({left: a.offsetLeft - 40, behavior: calm ? "auto" : "smooth"});
}), {rootMargin: "-45% 0px -54% 0px"});
all("main section").forEach(s => here.observe(s));

// the final boss: three hits and the revision is approved
let hp = 3; const boss = $("#boss"), pic = boss.firstChild, bar = $("#hp"), hall = $("#contact");
const life = () => { bar.textContent = hp ? `Revisi ${hp}/3` : "Approved!"; };
boss.onclick = () => {
  if (!hp) { hp = 3; hall.classList.remove("won"); pic.src = "img/boss-idle.png"; pic.alt = "Hit the final boss, Revisi"; return life(); }
  hp--; life(); pic.src = "img/boss-hurt.png"; boss.classList.add("hit");
  setTimeout(() => { boss.classList.remove("hit"); if (hp) pic.src = "img/boss-idle.png"; else { hall.classList.add("won"); pic.src = "img/approved0.png"; pic.alt = "Approved. Play again"; } }, 260);
};
life();
