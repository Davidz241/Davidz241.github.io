/* ===== Projekt-Daten =====
   view bestimmt, was im Overlay links gezeigt wird:
     view: "video"   -> video: "videos/xyz.mp4"
     view: "model"   -> model: "models/xyz.glb"   (3D-Ansicht, drehbar)
     view: "images"  -> images: ["images/a.webp", { src: "images/b.webp", caption: { de: "…", en: "…" } }]
                        (Vertical Slice / Bildergalerie mit Pfeilen, Punkten und Tastatur)
   Ohne view wird automatisch erkannt: model > video > images > poster.
   poster bleibt immer das Vorschaubild der Kachel. */
const projects = [
  {
    title: "First Time Unreal Engine",
    semester: 0,
    cat: "Game",
    text: { de: "Mein erstes Projekt in der Unreal Engine, entstanden als Schulprojekt.", en: "My first project in Unreal Engine, created as a school project." },
    tags: { de: ["Unreal Engine", "Schulprojekt"], en: ["Unreal Engine", "School project"] },
    view: "video", poster: "images/SchoolProject.webp", gif: "", video: "videos/School Project/Project-david.mp4"
  },
  {
    title: "Entry Project (HFU)",
    semester: 1,
    cat: "Game",
    text: { de: "Mein Einstiegsprojekt an der Hochschule Furtwangen (HFU).", en: "My entry project at Furtwangen University (HFU)." },
    tags: { de: ["HFU", "Studium"], en: ["HFU", "Studies"] },
    view: "video", poster: "images/Entry Project/EntryHaupt.webp", gif: "", video: "videos/Entry Project/EntryVideo.webm"
  },
  {
    title: "Visual 2 Project (HFU)",
    semester: 2,
    cat: "Art",
    text: { de: "Projekt zur visuellen Gestaltung (HFU).", en: "Project on visual design (HFU)." },
    tags: { de: ["Kunst", "Design", "3D"], en: ["Art", "Design", "3D"] },
    view: "model", poster: "images/Knight_blender_1_HI.webp",
    model: "models/KnightFinal.glb"
  },
  {
    title: "Sound 1 Project (HFU)",
    semester: 2,
    cat: "Audio",
    text: { de: "Einfaches Projekt immersiver Audio-Visualer Wahrnehmung (HFU).", en: "Simple project on immersive audio-visual perception (HFU)." },
    tags: { de: ["Sounddesign", "Unreal Engine"], en: ["Sound design", "Unreal Engine"] },
    view: "video", poster: "images/Sound 1/Sound 1.webp", gif: "", video: "videos/Sound 1/Sound 1.webm"
  },
  {
    title: "Project 2 (physical game) (HFU)",
    semester: 2,
    cat: "Game",
    text: { de: "Projekt der erstellung eines physischen spiels (HFU).", en: "Project for creating a physical game (HFU)." },
    tags: { de: ["HFU", "Studium", "Game"], en: ["HFU", "Studies", "Game"] },
    view: "images", images:
    ["images/Project_2/Project_2_1.webp",
      "images/Project_2/Project_2_2.webp",
      "images/Project_2/Project_2_3.webp",
      "images/Project_2/Project_2_4.webp",
      "images/Project_2/Project_2_5.webp"],
      poster: "images/Project_2/Project_2_1.webp"
  },
  {
    title: "Sound 2 Project (HFU)",
    semester: 3,
    cat: "Audio",
    text: { de: "Fortgeschrittenes Projekt in immersivem Game-Audio.", en: "Advanced project in immersive game audio." },
    tags: { de: ["Sounddesign", "Unreal Engine"], en: ["Sound design", "Unreal Engine"] },
    view: "images",
    poster: "images/Sound 2/Sound2.1.webp",
    gif: "",
    images: [
      "images/Sound 2/Sound2.0.webp",
      "images/Sound 2/Sound2.1.webp"
    ]
  },
  {
    title: "Visual 3 Project (HFU)",
    semester: 3,
    cat: "Art",
    text: { de: "Projekt zur visuellen Gestaltung von Animationen (HFU).", en: "Project on visual design of animations (HFU)." },
    tags: { de: ["Kunst", "Design", "3D"], en: ["Art", "Design", "3D"] },
    view: "video", gif: "",
    poster: "images/Visual 3/bob.png",
    videos: [
      "videos/Visual 3/AnticipationAnimation.webm",
      "videos/Visual 3/BallWithEmotion.webm",
      "videos/Visual 3/BouncingBall.webm",
      "videos/Visual 3/FaceAnimation3D.webm",
      "videos/Visual 3/SecondaryAction.webm",
      "videos/Visual 3/SquashStretch.webm",
      "videos/Visual 3/WalkCycle2D.webm",
      "videos/Visual 3/WalkCycle3D.webm"
    ]
  },
  {
    title: "Project 3 (digital Game) (HFU)",
    semester: 3,
    cat: "Game",
    text: { de: "Projekt die Entwicklung eines digitalen Spiels (HFU).", en: "Project on developing a digital game (HFU)." },
    tags: { de: ["Kunst", "Design", "3D" , "Game"], en: ["Art", "Design", "3D", "Game"] },
    view: "web",
    poster: "games/Project%203/Game.png",
    web: "games/Project%203/Game.html",
    downloads: {
      windows: "games/Project3-Windows.zip",
      mac: null,
      linux: "games/Project3-Linux.zip"
    }
  }
];



/* ===== Übersetzungen / Translations ===== */
const i18n = {
  de: {
    title: "Zinnatullin – Portfolio", nav_projects: "Projekte", nav_about: "Über mich", nav_career: "Projekt timeline", nav_contact: "Kontakt",
    h1: "Games and immersive Media",
    hero_p: "Hey, ich bin David Zinnatullin. Ich bin Student an der Hochschule Furtwangen (HFU) und interessiere mich für Game-Entwicklung und immersives Game-Audio.",
    btn_projects: "Projekte ansehen", btn_contact: "Kontakt aufnehmen", h_projects: "Projekte", h_about: "Über mich", photo: "Ich",
    about_p1: "Ich studiere an der Hochschule Furtwangen (HFU) und entwickle Spiele-Projekte. Mich begeistert, wie Bild und Ton zusammen eine Welt glaubwürdig machen.",
    about_p2: "Audio und Game Design sind meine Hauptinteressen. Ich freue mich über Möglichkeiten, an immersivem Game-Audio und Sounddesign zu arbeiten.",
    sk1_h: "Game-Entwicklung",
    sk1_p: "Unreal Engine, Godot Engine",
    sk2_h: "Audio",
    sk2_p: "Basics über die Menschliche Auditive Wahrnehmung, FMOD, UE Mega Sounds, ableton, reaper",
    sk3_h: "Web",
    sk3_p: "HTML, CSS, JavaScript/TypeScript",
    sk4_h: "3D",
    sk4_p: "Blender",
    sk5_h: "Programmiersprachen",
    sk5_p: "C# , Java, GDscript, C++ (grundlagen)",
    h_career: "Projekt timeline",
    semester: n => n === 0 ? "Schule" : `${n}. Semester`,
    institution: n => n === 0 ? "Schulprojekt" : "Studium, Hochschule Furtwangen (HFU)",
    t_time: "",
    t1_h: "Studium, Hochschule Furtwangen (HFU)",  t1_p: "Einstiegsprojekt und Sound Project (Grundlagen in immersivem Game-Audio).",
    t2_h: "Schule",  t2_p: "Erstes Projekt in der Unreal Engine.",
    t3_h: "Studium, Hochschule Furtwangen (HFU)",  t3_p: "Theory 2 Project (Audio-Visual Perception).",
    t4_h: "Studium, Hochschule Furtwangen (HFU)",  t4_p: "Sound 1 Project (Audio-Visuale Wahrnehmung).",
    t5_h: "Studium, Hochschule Furtwangen (HFU)",  t5_p: "Projekt 2 (Physisches Spiel).",
    h_contact: "Schreib mir.", contact_p: "Du hast eine Frage oder möchtest zusammenarbeiten? Ich freue mich auf deine Nachricht.",
    all: "Alle", cats: { Art: "Kunst Projekte", Game: "Game Projekte", Audio: "Sound Projekte" },
    open: t => t + " öffnen", preview: t => "Vorschau " + t, close: "Schließen", filter: "Projekte filtern",
    langLabel: "Sprache wechseln", langBtn: "EN", themeLabel: "Farbschema wechseln"
  },
  en: {
    title: "Zinnatullin – Portfolio", nav_projects: "Projects", nav_about: "About", nav_career: "Project Timeline", nav_contact: "Contact",
    h1: "Games and immersive Media",
    hero_p: "Hey, I’m David Zinnatullin. I study at Furtwangen University (HFU) and I’m interested in game development and immersive game audio.",
    btn_projects: "View projects", btn_contact: "Get in touch", h_projects: "Projects", h_about: "About me", photo: "Me",
    about_p1: "I study at Furtwangen University (HFU) and build game projects. I’m fascinated by how visuals and sound together make a world believable.",
    about_p2: "Audio and game Design are my main interests. I’m happy to explore opportunities to work on immersive game audio and sound design.",
    sk1_h: "Game development", sk1_p: "Unreal Engine, Godot Engine", 
    sk2_h: "Audio", sk2_p: "Basics about Human Auditive Perception, FMOD, UE Mega Sounds, ableton, reaper", 
    sk3_h: "Web", sk3_p: "HTML, CSS, JavaScript/TypeScript",
    sk4_h: "3D", sk4_p: "Blender, MaterialMaker",
    sk5_h: "coding languages", sk5_p: "C# , Java, GDscript, C++ (basics)",
    h_career: "Project Timeline",
    semester: n => n === 0 ? "School" : `Semester ${n}`,
    institution: n => n === 0 ? "School project" : "Studies, Furtwangen University (HFU)",
    t_time: "", 
    t1_h: "Studies, Furtwangen University (HFU)", t1_p: "Entry project.", 
    t2_h: "School", t2_p: "First project in Unreal Engine.",

    t3_h: "Studies, Furtwangen University (HFU)",  t3_p: "Theory 2 Project (Audio-Visual Perception).",
    t4_h: "Studies, Furtwangen University (HFU)", t4_p: "Sound 1 Project.",
    t5_h: "Studies, Furtwangen University (HFU)", t5_p: "Project 2 (Physical game).",
    h_contact: "Get in touch.", contact_p: "Have a question or want to work together? I’d love to hear from you.",
    all: "All", cats: { Art: "Art Projects", Game: "Game Projects", Audio: "Sound Projects" },
    open: t => "Open " + t, preview: t => "Preview of " + t, close: "Close", filter: "Filter projects",
    langLabel: "Switch language", langBtn: "DE", themeLabel: "Toggle colour scheme"
    
  }
};
let lang = 'de', cat = 'Alle', current = null;
try { lang = localStorage.getItem('lang') || (navigator.language || 'de').slice(0, 2); } catch (e) { lang = (navigator.language || 'de').slice(0, 2); }
if (!i18n[lang]) lang = 'en';
const T = () => i18n[lang];
const categoryLabel = key => T().cats?.[key] ?? key;

const grid = document.getElementById('grid'), filters = document.getElementById('filters');
const dlg = document.getElementById('dlg'), dmedia = document.getElementById('dmedia');
const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4-2.5z" fill="currentColor"/></svg>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));



function render() {
  grid.innerHTML = '';
  projects.filter(p => cat === 'Alle' || p.cat === cat).forEach(p => {
    const b = document.createElement('button');
    b.className = 'tile'; b.type = 'button'; b.setAttribute('aria-label', T().open(p.title));
    const still = p.poster || p.gif;
    b.innerHTML = `<div class="media">
        ${still ? `<img src="${esc(still)}" alt="${esc(T().preview(p.title))}" loading="lazy">` : `<div class="ph">${icon}</div>`}
        ${!p.gif && p.video ? `<video muted loop playsinline preload="none"></video>` : ''}
        <span class="badge">${esc(categoryLabel(p.cat))}</span></div>
      <div class="info"><h3>${esc(p.title)}</h3><p>${esc(p.text[lang])}</p>
      <div class="tags">${p.tags[lang].map(t => `<span>${esc(t)}</span>`).join('')}</div></div>`;

    const img = b.querySelector('img'), vid = b.querySelector('video');
    let start = () => { }, stop = () => { };
    if (p.gif && img) {                       // GIF-Vorschau
      start = () => { img.src = p.gif; };
      stop = () => { img.src = p.poster || p.gif; };
    } else if (vid) {                         // Video-Vorschau (wirkt wie ein GIF)
      start = () => { if (!vid.src) vid.src = p.video; vid.classList.add('on'); vid.play().catch(() => { }); };
      stop = () => { vid.classList.remove('on'); vid.pause(); };
    }
    b.addEventListener('mouseenter', start); b.addEventListener('mouseleave', stop);
    b.addEventListener('focus', start); b.addEventListener('blur', stop);
    b.addEventListener('touchstart', start, { passive: true });
    b.addEventListener('click', () => openProject(p));
    grid.appendChild(b);
  });
}

/* ===== Ausführliche Beschreibungen (Overlay, linke Seite) =====
   Absätze mit \n\n trennen. Texte gerne durch eigene Details ersetzen. */
const longText = {
  "First Time Unreal Engine": {
    de: "Team: 3 Personen. \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Benutzt\n\nDieses Projekt war mein allererster Kontakt mit der Unreal Engine und entstand im Rahmen eines Schulprojekts. Ich habe dabei die Grundlagen des Editors kennengelernt: Level aufbauen, Assets platzieren, Beleuchtung setzen und erste Spielmechaniken umsetzen.\n\nDas Projekt war für mich der Startpunkt, aus dem mein Interesse an Game-Entwicklung entstanden ist. Es zeigt, wie ich mir die Engine selbstständig erarbeitet habe.",
    en: "Semester: 1\n\nTeam: 3 people \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Used\n\nThis project was my very first contact with Unreal Engine and was created as a school project. I learned the basics of the editor: building levels, placing assets, setting up lighting and implementing first gameplay mechanics.\n\nIt was the starting point of my interest in game development. It shows how I taught myself the engine."
  },
  "Entry Project (HFU)": {
    de: "Semester: 1\n\nTeam Größe: 4 Personen \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Benutzt\n\nMein Einstiegsprojekt an der Hochschule Furtwangen. \n\n Hierbei wurden wir ohne Vorkenntnisse in die Game-Entwicklung eingeführt. Wobei uns Agiles Abeiten mit dem Scrum-Framework gelehrt wurde.\n\n Wir haben ein Spiel von der ersten Idee über einen Prototypen bis hin zu einer präsentierbaren Version entwickelt.\n\nIch habe dabei Erfahrung in Teamarbeit, Planung und in der Zusammenarbeit von Design, Spieleentwicklung und Audio gesammelt.",
    en: "Semester: 1\n\nTeam size: 4 people \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Used\n\nMy entry project at Furtwangen University.\n\nWe were introduced to game development without prior knowledge, while learning agile working with the Scrum framework.\n\nWe developed a game from the first idea to a prototype and finally to a presentable version.\n\nI gained experience in teamwork, planning and collaboration between design, game-development and audio. "
  },
  "Theory 2 Project (HFU)": {
    de: "Semester: 2\n\nTeam: 3 Personen \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Benutzt\n\nIn diesem Projekt habe ich mich mit der audio-visuellen Wahrnehmung des Menschen beschäftigt: Wie verarbeiten wir Bild und Ton, und wie lässt sich dieses Wissen nutzen, um immersivere Spielerlebnisse zu gestalten?\n\nDie theoretischen Grundlagen wurden anschließend praktisch angewendet und getestet.",
    en: "Semester: 2\n\nTeam: 3 people \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Used\n\nIn this project I explored human audio-visual perception: how we process image and sound, and how this knowledge can be used to design more immersive play experiences.\n\nThe theoretical foundations were then applied and tested in practice."
  },
  "Sound 1 Project (HFU)": {
    de: "Semester: 2\n\nTeam: 2 Personen\n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Benutzt\n\nMein erstes Sound-Projekt an der Hochschule Furtwangen und die Einführung in immersives Game-Audio. Ich habe die Grundlagen des Sounddesigns und der Umsetzung in der Unreal Engine kennengelernt.\n\nAls Basis diente das „Theory 2“-Projekt, das ich gemeinsam mit einem ehemaligen Teammitglied durch die Integration von immersivem Sound gezielt auf die atmosphärische Szenerie abgestimmt habe.\n\nDas Projekt legte den Grundstein für meine späteren, komplexeren Audioarbeiten.",
    en: "Semester: 2\n\nTeam: 2 people \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Used\n\nMy first sound project at Furtwangen University and the introduction to immersive game audio. I learned the basics of sound design and implementation in Unreal Engine.\n\nThe project was based on the \"Theory 2\" project, which I worked on with a former team member, integrating immersive sound to create a more atmospheric scene.\n\nThe project laid the foundation for my later, more complex audio work."
  },
  "Visual 2 Project (HFU)": {
    de: "Semester: 2\n\nTeam: Einzelarbeit \n\n Software: Blender\n\nEin Projekt zur visuellen Gestaltung. Die Szene liegt als 3D-Modell vor und lässt sich hier direkt im Browser drehen und von allen Seiten betrachten.\n\nDieses Projekt war der erste einstieg in Blender\n\nSchwerpunkte waren Komposition, Formensprache, Materialien und der Allgemeine umgang mit 3D-Modellierung.",
    en: "Semester: 2\n\nTeam: Solo \n\n Software: Blender \n\nA project on visual design. The scene is available as a 3D model and can be rotated and viewed from all sides directly in the browser.\n\nThis project was my first introduction to Blender.\n\nThe focus was on composition, form language, materials and general handling of 3D modeling."
  },
  "Project 2 (physical game) (HFU)": {
    de: "Semester: 2\n\nTeam: 4 Personen \n\nBei diesem Projekt ging es um die Entwicklung eines physischen Spiels. Anders als bei digitalen Spielen musste alles greifbar funktionieren: Regeln, Material, Spielfluss und Balancing.\n\nDurch wiederholtes Testen mit echten Spielenden wurde das Konzept Schritt für Schritt verbessert.",
    en: "Semester: 2\n\nTeam: 4 people \n\nThis project was about developing a physical game. Unlike digital games, everything had to work tangibly: rules, materials, game flow and balancing.\n\nThrough repeated playtesting with real players the concept was improved step by step."
  },
  "Sound 2 Project (HFU)": {
    de: "Semester: 3\n\nTeam: 2 Personen \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Benutzt\n\nEin fortgeschrittenes Projekt zu immersivem Game-Audio. Im Mittelpunkt stand die Frage, wie Klang einen Raum glaubwürdig macht: Atmosphären, räumliche Positionierung, Reaktion auf das Spielgeschehen und die Mischung der einzelnen Ebenen.\n\nUmgesetzt wurde das Ganze in der Unreal Engine. Ziel war es, dass Spielende den Ton nicht nur hören, sondern die Welt durch ihn fühlen.",
    en: "Semester: 3\n\nTeam: 2 people \n\nEngine: Unreal Engine (Blueprints) \n\nAsset Packs Used\n\nAn advanced project on immersive game audio. The focus was on how sound makes a space believable: ambiences, spatial positioning, reacting to gameplay and mixing the individual layers.\n\nIt was implemented in Unreal Engine. The aim was for players not just to hear the audio, but to feel the world through it."
  },
  "Visual 3 Project (HFU)": {
    de: "Semester: 3\n\nTeam: Einzelarbeit. \n\n Software: Blender, Krita \n\nEin Projekt zur erweiterung der Visual Design Fähigkeiten und der einstieg in Animationsdesign.\n\nSchwerpunkte waren die 12 Prinzipien der Animation, Bewegung und Zeit, Strukturelles Storytelling und Visuelle Gestaltung.",
    en: "Semester: 3\n\nTeam: Solo \n\n Software: Blender, Krita \n\nA project to expand visual design skills and an introduction to animation design.\n\nThe focus was on the 12 principles of animation, movement and time, structural storytelling and visual design."
  },
  "Project 3 (digital Game) (HFU)": {
    de: "Semester: 3\n\nTeam Größe: 4 Personen \n\nEngine: Godot Engine (C#) \n\nAssets selbst erstellt\n\nDer Web Build funktioniert nicht richtig, da C# und FMOD Nicht kompatibel mit WEB sind.\n\nEin Projekt zur Entwicklung eines digitalen Spiels. Ich habe mich auf Sound und die Umsetzung 3D-Assets konzentriert. Wobei Coden auch ein kleinen Teil meiner aufgabe war.\n\nDas Projekt zeigt, wie ich meine Kenntnisse in Game-Design, 3D-Modellierung und Programmierung zusammengebracht habe.",
    en: "Semester: 3\n\nTeam size: 4 people \n\nEngine: Godot Engine (C#) \n\nAssets self-created\n\nThe web build is not working correctly, as C# and FMOD are not compatible with the web platform.\n\nA project on developing a digital game. I focused on sound and the implementation of 3D assets, while coding was also a small part of my task.\n\nThe project shows how I combined my knowledge in game design, 3D modeling and programming."
  }
};
const longHtml = p => {
  const t = (longText[p.title] || {})[lang] || '';
  return t.split(/\n\n+/).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join('');
};
function fillInfo(p) {
  document.getElementById('dtitle').textContent = p.title;
  document.getElementById('dtext').textContent = p.text[lang];
  document.getElementById('dlong').innerHTML = longHtml(p);
  document.getElementById('dtags').innerHTML = p.tags[lang].map(t => `<span>${esc(t)}</span>`).join('');

  const downloads = document.getElementById('ddownloads');
  if (!downloads) return;

  if (!p.downloads) {
    downloads.innerHTML = '';
    return;
  }

  const downloadLabel = lang === 'de' ? 'Spiel herunterladen' : 'Download game';
  const unavailableLabel = lang === 'de' ? 'Noch nicht verfügbar' : 'Not available yet';
  const platforms = [
    { key: 'windows', name: 'Windows', icon: 'WIN' },
    { key: 'mac', name: 'macOS', icon: 'MAC' },
    { key: 'linux', name: 'Linux', icon: 'LNX' }
  ];

  downloads.innerHTML = `<h4>${esc(downloadLabel)}</h4><div class="download-grid">${platforms.map(platform => {
    const file = p.downloads[platform.key];
    return file
      ? `<a class="download-btn" href="${esc(file)}" download><span>${esc(platform.icon)}</span><b>${esc(platform.name)}</b></a>`
      : `<button class="download-btn unavailable" type="button" disabled><span>${esc(platform.icon)}</span><b>${esc(platform.name)}</b><small>${esc(unavailableLabel)}</small></button>`;
  }).join('')}</div>`;
}

/* ===== Overlay-Medium: 3D / Video / Bildergalerie ===== */
let galleryStep = null;
function pickView(p) {
  const v = p.view || (p.web ? 'web' : p.model ? 'model' : p.video || p.videos?.length ? 'video' : p.images?.length ? 'images' : 'poster');
  if (v === 'web' && !p.web) return 'poster';
  if (v === 'model' && !p.model) return 'poster';
  if (v === 'video' && !p.video && !p.videos?.length) return 'poster';
  if (v === 'images' && !p.images?.length) return 'poster';
  return v;
}
function mediaHtml(p) {
  switch (pickView(p)) {
    case 'model':
      return `<model-viewer src="${esc(p.model)}" poster="${esc(p.poster)}" alt="3D: ${esc(p.title)}"
         camera-controls auto-rotate touch-action="pan-y" shadow-intensity="1"
         environment-image="neutral"></model-viewer>`;
    case 'video':
      if (p.videos?.length) {
        return `<div class="video-gallery"><div class="vstage"><video controls autoplay muted loop playsinline></video>
          ${p.videos.length > 1 ? `<button class="gnav prev" type="button" aria-label="‹">‹</button><button class="gnav next" type="button" aria-label="›">›</button>` : ''}
        </div><div class="vbar"><span class="vcap"></span><div class="vdots">${p.videos.map((_, i) => `<button type="button" aria-label="${i + 1}"></button>`).join('')}</div></div></div>`;
      }
      return `<video src="${esc(p.video)}" poster="${esc(p.poster)}" controls autoplay muted loop playsinline></video>`;
    case 'images':
      return `<div class="gallery"><div class="gstage"><img class="gimg" alt="">
          ${p.images.length > 1 ? `<button class="gnav prev" type="button" aria-label="‹">‹</button><button class="gnav next" type="button" aria-label="›">›</button>` : ''}
        </div>
        <div class="gbar"><span class="gcap"></span>
          <div class="gdots">${p.images.length > 1 ? p.images.map((_, i) => `<button type="button" aria-label="${i + 1}"></button>`).join('') : ''}</div>
        </div></div>`;
    case 'web':
      return `<iframe class="game-frame" src="${esc(p.web)}" title="${esc(p.title)}" allow="fullscreen; autoplay; gamepad; pointer-lock" allowfullscreen tabindex="0" loading="eager"></iframe>`;
    default:
      return p.poster || p.gif ? `<img src="${esc(p.gif || p.poster)}" alt="">` : `<div class="ph">${icon}</div>`;
  }
}
function galleryCaption(item) {
  const c = item.caption;
  return c ? (typeof c === 'string' ? c : c[lang] || '') : '';
}
function initGallery(p) {
  galleryStep = null;
  const g = dmedia.querySelector('.gallery');
  if (!g || pickView(p) !== 'images') return;
  const items = p.images.map(x => typeof x === 'string' ? { src: x } : x);
  const img = g.querySelector('.gimg'), cap = g.querySelector('.gcap');
  const dots = [...g.querySelectorAll('.gdots button')];
  let i = 0;
  const show = n => {
    i = (n + items.length) % items.length;
    img.src = items[i].src;
    img.alt = `${p.title} ${i + 1}/${items.length}`;
    cap.textContent = galleryCaption(items[i]);
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
  };
  dots.forEach((d, k) => d.onclick = () => show(k));
  g.querySelector('.prev')?.addEventListener('click', () => show(i - 1));
  g.querySelector('.next')?.addEventListener('click', () => show(i + 1));
  galleryStep = d => items.length > 1 && show(i + d);
  show(0);
}
function initVideos(p) {
  const g = dmedia.querySelector('.video-gallery');
  if (!g || !p.videos?.length) return;
  const video = g.querySelector('video');
  const dots = [...g.querySelectorAll('.vdots button')];
  const cap = g.querySelector('.vcap');
  let i = 0;
  const show = n => {
    i = (n + p.videos.length) % p.videos.length;
    video.pause();
    video.src = p.videos[i];
    video.poster = p.poster || '';
    video.load();
    video.play().catch(() => {});
    cap.textContent = `${i + 1} / ${p.videos.length}`;
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
  };
  dots.forEach((d, k) => d.onclick = () => show(k));
  g.querySelector('.prev')?.addEventListener('click', () => show(i - 1));
  g.querySelector('.next')?.addEventListener('click', () => show(i + 1));
  galleryStep = d => p.videos.length > 1 && show(i + d);
  show(0);
}
dlg.addEventListener('keydown', e => {
  if (!galleryStep) return;
  if (e.key === 'ArrowLeft') galleryStep(-1);
  if (e.key === 'ArrowRight') galleryStep(1);
});
function openProject(p) {
  current = p;
  dmedia.innerHTML = mediaHtml(p);
  initGallery(p);
  initVideos(p);
  fillInfo(p);
  dlg.showModal();

  const gameFrame = dmedia.querySelector('.game-frame');
  if (gameFrame) {
    gameFrame.addEventListener('load', () => {
      gameFrame.focus();
    });
    gameFrame.addEventListener('pointerdown', () => {
      gameFrame.focus();
      try {
        gameFrame.contentDocument?.getElementById('canvas')?.focus();
      } catch (_) {}
    });
  }
}
function closeDlg() { dlg.close(); }
document.getElementById('dclose').onclick = closeDlg;
dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
dlg.addEventListener('close', () => { dmedia.innerHTML = ''; galleryStep = null; });

function buildFilters() {
  filters.innerHTML = '';
  ['Alle', ...new Set(projects.map(p => p.cat))].forEach(c => {
    const b = document.createElement('button');
    b.textContent = c === 'Alle' ? T().all : categoryLabel(c);
    b.setAttribute('aria-pressed', c === cat);
    b.onclick = () => { cat = c; buildFilters(); render(); };
    filters.appendChild(b);
  });
}

function buildTimeline() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  const sorted = [...projects].sort((a, b) => b.semester - a.semester);
  timeline.innerHTML = sorted.map(p => `
    <li>
      <time>${esc(T().semester(p.semester))}</time>
      <h3>${esc(T().institution(p.semester))}</h3>
      <p>${esc(p.title)} — ${esc(p.text[lang])}</p>
    </li>
  `).join('');
}
function setLang(l) {
  lang = l;
  try { localStorage.setItem('lang', l); } catch (e) { }
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T()[el.dataset.i18n]; });
  document.title = T().title;
  const lb = document.getElementById('lang');
  lb.textContent = T().langBtn; lb.setAttribute('aria-label', T().langLabel);
  document.getElementById('theme').setAttribute('aria-label', T().themeLabel);
  document.getElementById('dclose').setAttribute('aria-label', T().close);
  filters.setAttribute('aria-label', T().filter);
  buildFilters(); render(); buildTimeline();
  if (dlg.open && current) {
    fillInfo(current);
    initGallery(current);
  }
}
document.getElementById('lang').onclick = () => setLang(lang === 'de' ? 'en' : 'de');
setLang(lang);

document.getElementById('yr').textContent = new Date().getFullYear();
document.getElementById('theme').onclick = () => {
  const r = document.documentElement, dark = matchMedia('(prefers-color-scheme:dark)').matches;
  const cur = r.dataset.theme || (dark ? 'dark' : 'light');
  r.dataset.theme = cur === 'dark' ? 'light' : 'dark';
};
