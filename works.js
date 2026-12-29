// Shared by the 8-bit page (index.html, app.js) and the professional page (pro.html, pro.js): every video and photo, in the categories of the Canva portfolio. A world = one category; a stage = one part of it: [name, for whom, row, row ...];
// a row = tiles that share one height; a tile = [id, title, shape]: media/<id>.mp4 is the video, preview/<id>.mp4 its silent loop. Shapes: 9/16 unless given.
// A row [label, key] is a photo wall instead: photo/<key>-<n>.jpg, shapes in photos.js. wall and floor pick the pixel art, end = the lowest colour of the sky.
const WIDE = "16/9", POST = "4/5", SQUARE = "1/1";
const WORLDS = [
  {id: "graduation", name: "Graduation", who: "Graduation films", photos: "graduation", hero: "g0", wall: 0, floor: 0, end: "#e4f6ff", stages: [
    ["", "",
      [["grad-1", "Unpad"], ["grad-2", "Ikopin"], ["grad-3", "ITB"]],
      [["grad-4", "Secapa AD", WIDE], ["grad-5", "IPDN", WIDE]]]]},
  {id: "fore", name: "Fore Coffee", who: "Multimedia intern, Aug to Nov 2024", logo: "t-fore", hero: "g2", wall: 0, floor: 0, end: "#e4f6e0", stages: [
    ["Video content", "Event reels for Fore Coffee",
      [["fore-1", "Jakarta Fashion Week"], ["fore-2", "Coffee Saturdate"], ["fore-3", "At the stadium"]]],
    ["Graphics", "", ["Instagram feed designs", "fore"]]]},
  {id: "pio", name: "PIO Digital", who: "Freelance video editor, Oct 2025 to May 2026", logo: "t-pio", hero: "g4", wall: 1, floor: 1, end: "#ffd86a", stages: [
    ["Showreel", "My editing showreel from PIO Digital",
      [["reel-1", "Editing showreel", WIDE]]],
    ["WINCheez", "Recipe reels",
      [["wincheez-1", "Bolu gulung"], ["wincheez-2", "Misoa keju"], ["wincheez-3", "Chef Devina"]],
      [["wincheez-4", "Kurma keju"], ["wincheez-5", "Kolak keju"], ["wincheez-6", "Cheese sauce"]]],
    ["Pamapersada", "Office reels",
      [["pama-1", "Tebak aku"], ["pama-2", "Gen Z & millennials"], ["pama-3", "Stretching"]]]]},
  {id: "buzzle", name: "Buzzle", who: "Video editor intern, May to Nov 2026", logo: "t-buzzle", hero: "g5", wall: 0, floor: 3, end: "#ffdca8", stages: [
    ["Brand social media", "Mafowa, DMK, Proline, Nexon, Almoz",
      [["nexon-1", "Nexon: Slow shutter"], ["nexon-2", "Nexon: Everywhere"], ["nexon-3", "Nexon: After work"], ["nexon-4", "Nexon: Discipline"]],
      [["mafowa-1", "Mafowa: Chiara in motion"], ["mafowa-2", "Mafowa: Price drop"], ["mafowa-3", "Mafowa: Calendar"], ["proline-1", "Proline: Customer needs"]],
      [["dmk-1", "DMK: Rail crossing"], ["dmk-2", "DMK: IntelliRoad AI"], ["dmk-3", "DMK: IntelliRoad trial"], ["almoz-1", "Almoz x Rans"], ["almoz-2", "Almoz: Tournament"]]],
    ["Internal video", "Buzzle.id, Human of Buzzle, Top of Mind, Conversation with Yasa",
      [["buzzle-1", "Buzzle.id: Apple story"], ["buzzle-2", "Buzzle.id: Meta ad"], ["buzzle-3", "Human of Buzzle: Burnout"], ["tom-1", "Top of Mind: Rumus nyebrang"], ["yasa-1", "Conversation with Yasa"]]],
    ["Workshop ads", "BuzzMind, Anti Blunder, Crafting Brand's Legacy",
      [["buzzmind-1", "BuzzMind: Strategy Summit"], ["blunder-1", "Anti Blunder: PR crisis"], ["cbl-1", "Brand's Legacy: X factor"], ["cbl-2", "Brand's Legacy: Emotion"], ["cbl-3", "Brand's Legacy: Consistency"]]],
    ["EO & EOA teaser event", "Speaker teasers",
      [["ahok-1", "Ahok", WIDE], ["ferry-1", "Ferry Irwandi", WIDE], ["emka-1", "Moammar Emka", WIDE]],
      [["suhadi-1", "Edward Suhadi", WIDE], ["echa-1", "Echa Frauen", WIDE], ["speakers-1", "October speakers", WIDE]]],
    ["EO & EOA highlight event", "Event recaps",
      [["eo-1", "EO Wonder", WIDE], ["eo-2", "EO Verde Two", WIDE]],
      [["eo-3", "EO Cikarang", WIDE]]],
    ["Dummy project", "Pitch videos for Mekari, Hevit-C, Midtrans",
      [["mekari-1", "Mekari"], ["hevit-1", "Hevit-C: Title 1"], ["hevit-2", "Hevit-C: Title 2"]],
      [["midtrans-1", "Midtrans, English", WIDE], ["midtrans-2", "Midtrans, Indonesian", WIDE]]]]},
  {id: "urban", name: "Urban Radio", who: "Graphic design intern, Nov 2022 to Feb 2023", logo: "t-urban", hero: "g7", wall: 1, floor: 1, end: "#b8f0a0", stages: [
    ["Video content", "Social videos for Urban Radio Bandung",
      [["urban-1", "Lokasi Urban"], ["urban-2", "Earphones"], ["urban-3", "Indo Playlist Cup"], ["urban-4", "FYD school event"], ["urban-5", "Field report"]],
      [["urban-6", "On air", WIDE]]],
    ["Graphics", "", ["Instagram feed designs", "urban"]]]},
  {id: "product", name: "Product", who: "Ads and product videos", photos: "product", hero: "g9", wall: 0, floor: 3, end: "#f0fff4", stages: [
    ["Planet Fashion", "Clothing videos",
      [["planet-1", "Tees"], ["planet-2", "Redcable"], ["planet-3", "Varsity"]]],
    ["Glad 2 Glow", "Beauty ads",
      [["g2g-1", "IG ad"], ["g2g-2", "KOL re-edit", SQUARE]]],
    ["Kochaus Kitchen", "Kitchen studio",
      [["kochaus-1", "Kochaus Kitchen"]]]]},
  {id: "motion", name: "Motion graphic", who: "Event motion for tech communities", hero: "g10", wall: 3, floor: 0, end: "#ffd940", stages: [
    ["BWAI 2025", "Build with AI, GDG Bandung",
      [["bwai-1", "Opener", WIDE], ["bwai-2", "Coming soon", POST], ["bwai-3", "Last call", POST]]],
    ["Google I/O Extended 2025", "With DevFest, both for GDG Bandung",
      [["io-1", "Google I/O Extended"], ["devfest-1", "DevFest Bandung", WIDE]]],
    ["Infinite Creative", "Sample edit",
      [["infinite-1", "Sample edit"]]]]},
  {id: "weddings", name: "Pre-weddings", who: "Pre-wedding and engagement films", hero: "g12", wall: 2, floor: 2, end: "#ffeadc", stages: [
    ["", "",
      [["prewed-2", "Raisha & Oleksandr", WIDE], ["prewed-1", "Vanya & Imam", WIDE]],
      [["prewed-3", "Feby & Afif", WIDE], ["dila-1", "Dila & Arif, engagement", WIDE]]]]},
  {id: "movies", name: "Short movies", who: "Class films for FK Unpad, and a tourism ambassador film", hero: "g14", wall: 2, floor: 2, end: "#ffe0a0", stages: [
    ["", "",
      [["fk18-1", "Video Angkatan FK 2018", WIDE], ["fk19-1", "Video Angkatan FK 2019", WIDE]],
      [["mahu-1", "Video Angkatan FK 2020: MAHU", WIDE], ["duta-1", "Duta Pariwisata Jawa Barat 2026", WIDE]]]]},
  {id: "campaign", name: "Brand's campaign", who: "Campaign films", hero: "g15", wall: 0, floor: 0, end: "#fff0b0", stages: [
    ["", "",
      [["brew-1", "Brewspace #konekinpeople", WIDE], ["shopee-1", "Shopee x Intresse", WIDE]]]]},
  {id: "events", name: "Event videos", who: "Recaps for other clients", hero: "g16", wall: 1, floor: 1, end: "#ff6a9a", stages: [
    ["", "",
      [["kpu-1", "KPU two-day recap", WIDE], ["jamu-1", "Acaraki Jamu Festival"]]]]},
  {id: "photos", name: "Photos", who: "Stage, graduation and product photography", hero: "g18", wall: 0, floor: 1, end: "#d8ecec", stages: [
    ["Stage photography", "", ["Pesta Rakyat Komunikasi 2022", "prk"], ["Synchronize Festival 2023", "synchronize"], ["Social Chic 2025", "socialchic"]],
    ["Graduation", "", ["UNPAD, UPI, ITB, Telkom & more", "campus"], ["Universitas Padjadjaran", "unpad"], ["Universitas Pendidikan Indonesia", "upi"], ["Institut Teknologi Bandung", "itb"], ["Telkom University", "telkom"]],
    ["Product", "", ["Planet Fashion", "planet"], ["Menu Warkop Darin", "warkop"], ["Miasso Sosis", "miasso"]]]}];
// what the player shows for a tile or a photo: [heading, everything of that stage]
const label = (w, name) => !name ? w.name : w.id === "photos" ? name : `${w.name} | ${name}`;
const isWall = row => typeof row[0] === "string";
const STAGES = [["Showreel", [["showreel-2", "Full showreel"]]],
  ...WORLDS.flatMap(w => w.stages.flatMap(([name, , ...rows]) => isWall(rows[0]) ? rows.map(([part, key]) => [w.id === "photos" ? `${name} | ${part}` : label(w, name), PHOTOS[key].map((r, n) => [`photo/${key}-${n + 1}`])]) : [[label(w, name), rows.flat()]]))];
const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s), esc = s => s.replace(/&/g, "&amp;");

const ratio = shape => { const [a, b] = (shape || "9/16").split("/"); return a / b; };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const tile = ([id, title, shape]) => `
        <li style="--r:${ratio(shape).toFixed(4)}"${shape ? ' class="big"' : ""}><button type="button" data-open="${id}">
          <video muted loop playsinline preload="none" poster="preview/${id}.jpg" data-loop="preview/${id}.mp4" aria-hidden="true"></video><span>${esc(title)}</span>
        </button></li>`;
const videoRow = row => `<ul style="--sum:${row.reduce((n, t) => n + ratio(t[2]), 0).toFixed(3)};--n:${row.length}">${row.map(tile).join("")}</ul>`;
const photoWall = ([part, key]) => `<p>${esc(part)}</p><ul class="wall">${PHOTOS[key].map((r, n) => `
        <li style="--r:${r}"><button type="button" data-open="photo/${key}-${n + 1}"><img src="photo/${key}-${n + 1}.jpg" loading="lazy" alt="${esc(part)}, picture ${n + 1}"></button></li>`).join("")}</ul>`;

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
