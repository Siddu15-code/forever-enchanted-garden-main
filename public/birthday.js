/* =========================================================
   Romantic Birthday Website — JavaScript
   Handles: countdown intro, ambient FX, letter typing,
   gallery + lightbox with memory typing, timeline,
   reasons, wishes, scroll reveals, surprise confetti/fireworks.
   No audio / music of any kind.
   ========================================================= */

/* ---------- Photo data ---------- */
const PHOTOS = [
  {
    url: "src/assets/1.jpeg",
    emoji: "❤️",
    title: "Our First Photo Together ❤️",
    date: "29 August 2022",
    memory: `Manam dhigina first photo.
Manam ah roj antha bayapadukunta ah photo dhiginamoo thelusu ghaa...
Ah feeling ah veru asaluuu.
Nik gurthunado ledhoo...
29 Aug 2022...
Manam first time oka photo dhigina rojuuuu.`,
  },
  {
    url: "src/assets/2.jpeg",
    emoji: "🌿",
    title: "Our First Temple Together ❤️",
    date: "7 September 2023",
    memory: `Nak asalu temple antee interest undavu.
Kani ah roj ni kosam nen temple kii vachinaa.
Ah roj nak inka gurthunadhiii.
Manam ISKCON Temple velinam.
Manam first temple together gha veladam.
Chala manchiga dharsanam chesukunam.
Ah roj eppatiki special.`,
  },
  {
    url: "src/assets/3.jpeg",
    emoji: "🌊",
    title: "Our First Trip Together ❤️",
    date: "",
    memory: `Mana first saving tho velinaa trip edhii.
Chala manchigaa enjoy chesinam.
First time mana parents kii chepakunda Hyderabad dhati veladam.
Ah excitement...
Ah freedom...
Ah memories...
Chala bhaga enjoy chesinam.`,
  },
  {
    url: "src/assets/4.jpeg",
    emoji: "🏰",
    title: "My Favorite Photo ❤️",
    date: "",
    memory: `Mana photos loo naa favorite photo edhii.
E photo chusinappudalla mana memories anni gurthosthayi.
Edhi naa heart ki chala close.`,
  },
  {
    url: "src/assets/5.jpeg",
    emoji: "💖",
    title: "Our Third Trip ❤️",
    date: "",
    memory: `Manam velina 3rd trip edhii.
Places anni gurthu undakapovachu...
Kani...
Nen nitho spend chesina time matram eppatiki marchipolenu.
Nitho unna prathi second naa favourite memory.`,
  },
  {
    url: "src/assets/6.jpeg",
    emoji: "🚆",
    title: "Our Second Train Journey ❤️",
    date: "",
    memory: `Mana second train journey edhi.
Mana parents tho kalisi velinaa first journey.
Ah photo dhiganiki antha bayapadamoo...
Ah feeling ah veree.
Train journey motham chala enjoy chesinam.`,
  },
  {
    url: "src/assets/7.jpeg",
    emoji: "🌸",
    title: "Three Beautiful Days ❤️",
    date: "",
    memory: `Ee 3 days...
Mana parents tho unna...
Kani manam mana own world lo unnattu enjoy chesinam.
Chala jokes vesukunam.
Chala navvukunnam.
Chala enjoy chesinam.
Ee memories eppatiki special.`,
  },
  {
    url: "src/assets/8.jpeg",
    emoji: "✨",
    title: "Lord Venkateswara swamy Blessing ❤️",
    date: "",
    memory: `Manam iddaram Kalisi venkateswara Swamy ni chusina roju.
Nak ee memory chalu.
Manam ee photo dhiganiki antha kasta padamooo.
Mummy Daddy vallani pampinchi mari photo dhiginam.
Nijamga nenu dhigalemu anukunna.
Kani Swamy unnadu.
Ah roj vallani pampinchi...
Swamy mundu manaki ee beautiful photo dhigela chesadu.
Ee memory naa life lo eppatiki special.`,
  },
];

const GALLERY_ENDING = `"Prathi photo oka memory.
Prathi memory oka smile.
Prathi smile ki reason nuvve.
Love You Forever Bhavi ❤️"`;

const TIMELINE = [
  { title: "The Day We Met", date: "16 July 2004", text: "The day destiny quietly began writing our love story. fate had already connected our hearts." },
  { title: "Our First Conversation", date: "7 March 2019", text: "On this day, I finally gathered the courage to express my love. It wasn't just a conversation — it was the beginning of everything I had dreamed of." },
  { title: "Our First Selfie", date: "22 August 2022", text: "Our first selfie captured more than our smiles. It captured the beginning of countless beautiful memories together." },
  { title: "Our First Trip — Vizag & Araku", date: "14 August 2025", text: "Our first journey together became one of the most unforgettable chapters of our lives. We visited the sacred Simhachalam Temple and prayed together. We explored the beautiful beaches and peaceful places around Vizag. Then we travelled to Araku Valley where every moment felt magical — the breathtaking Katiki Waterfall, the mysterious Borra Caves, the beautiful Wooden Bridge, the fresh mountain air, the delicious local food, and every little laugh we shared. That trip wasn't just about places. It was about creating memories I'll cherish forever." },
  { title: "Our Happiest Day", text: "I don't have just one happiest day. Every single day I talk to you, or spend time with you becomes the happiest day of my life." },
  { title: "The Day I Realized I Love You", text: "I don't remember a single day — because I feel I've loved you since my childhood. Some feelings are so pure that they don't have a beginning. Loving you has always felt like a part of my heart." },
  { title: "Today's Birthday Celebration", text: "Today, your absence makes my heart miss you deeply. Even though we couldn't celebrate together, I prayed for you with all my heart. I had the blessed darshan of Lord Venkateswara Swamy and prayed for your happiness, your health, your dreams, and our forever together. That prayer is my birthday gift to you." },
  { title: "Forever Together ❤️", text: "I have only one promise. I will never leave your hand until my last breath. Even in the final seven seconds of my life, the only person I want to think about is you. No matter what life brings, my heart will always choose you. Forever… it's you." },
];

const REASONS = [
  "Your beautiful smile","Your kindness","Your caring heart","Your laugh",
  "The way you support me","The happiness you bring into my life","Your strength",
  "Your honesty","Your beautiful eyes","Your loving nature","Your patience",
  "Your innocence","Your confidence","Your hugs","Your cute expressions",
  "Your positivity","Your beautiful soul","Your intelligence","Every little thing about you",
  "You are my forever",
];

const WISHES = [
  "Happy Birthday My Love ❤️",
  "May your smile shine forever.",
  "May every dream come true.",
  "May happiness always stay with you.",
  "May our love become stronger every year.",
  "May God bless you with endless joy.",
  "I will always be beside you.",
];

const LETTER = `Happy Birthday Bhavi ❤️

Ah oka rojuuu nen nik propose cheyakuntee mana life vere untunde amo ani anipisthadii.
Naa life loo ah oka manchi pani chesinaa ani anipistaa ah okati.
Epudu nuv natho unnav naa life kii edhi chaluuu.
Nen mata esthunaa, ah situation vachinaa nen nii hand viduvaaa.

7 March 2019 manam ok ani anukunaa ah roju, but nen apuduu propose chesinanooo thelvaduuuu. Antee "I Love U" ani chala days tharvatha chepinaa.
Chusthu chusthu 7 years of mana journey ayindhi.
Manam chala njoy chesinam, thirigina chala... antee chala njoy chesinam.
Inkaa chala memory chesukundam.
Chala njoy cheydam.

Manam first trip Vizag Araku kosam manam 1 year mundu nuchi save chesukoni mari velinam.
Mana money tho manam manchigaa njoy chesi vachinam.

Next vasthee naa bday ki surprise chesinav ah orphan house loo,
Naa life loo asaluuu marchipnu.
Malla monna bday kii surprise nachindhi,
Inka chala njoy chesinam Sudheer inka Pranay Anna vallathoo.

Okati chepthunaa...
Ah oka roj ah alla cheyakuntee nen ella undee vadini kakapovachuuuu,allochinchi chey m chesinaa
Antee naa pranam alla untadhi,Chepuu allochichala ghaa next time repeat kadu anuukuntunaa.
Chepthunaa...
Avaru em ayina feel chesinaa m kaduu,Kani nuv chesthe nen tatukolenuu,Asalu thatukolenu,
Gurthu unchukooo, Antee.......

Love Forever. Maaa❤️

Nuv bhada padakuu,
Nen nii bday kii blessings thisukuntaa,
Next time pakka plan cheyadam,
Money untee velipodam,
Antee manchiga njoy cheyadam,
Nuv bhada paduku,
Nen velinaa nuv vachinateee,
Tension vaduu,
Nuv Hyderabad vachinaka podammm,
Edhi nik vachee varakuu naa Swamy dharsanam kavala ani anukuntunaaaa.

But Miss You Caps... ❤️

Love You Caps... Forever. ❤️

❤️ Forever Yours,
Siddharth ❤️`;

/* ---------- Countdown intro ---------- */
function runCountdown(){
  const el = document.getElementById("countdown");
  const landing = document.getElementById("landing");
  const site = document.getElementById("site");
  let n = 5;
  el.textContent = n;
  const tick = setInterval(()=>{
    n--;
    if(n>0){
      el.style.animation="none"; void el.offsetWidth; el.style.animation="";
      el.textContent = n;
    } else {
      clearInterval(tick);
      el.textContent = "❤️";
      setTimeout(()=>{
        landing.classList.add("gone");
        site.classList.remove("hidden");
        setTimeout(()=>landing.remove(), 1300);
        initReveals();
        startLetterTyping();
      }, 700);
    }
  }, 1000);
}

/* ---------- Ambient FX ---------- */
function spawn(container, className, count, factory){
  const el = document.getElementById(container);
  for(let i=0;i<count;i++){ el.appendChild(factory(i)); }
}

function makeStar(){
  const s = document.createElement("div");
  s.className = "star";
  s.style.left = Math.random()*100+"vw";
  s.style.top = Math.random()*100+"vh";
  s.style.animationDelay = Math.random()*3+"s";
  s.style.opacity = 0.3 + Math.random()*0.7;
  return s;
}
function makeParticle(){
  const p = document.createElement("div");
  p.className = "particle";
  p.style.left = Math.random()*100+"vw";
  const dur = 10 + Math.random()*18;
  p.style.animationDuration = dur+"s";
  p.style.animationDelay = -Math.random()*dur+"s";
  p.style.width = p.style.height = (3+Math.random()*6)+"px";
  return p;
}
function makeHeart(){
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = ["❤","♥","💕","💗"][Math.floor(Math.random()*4)];
  h.style.left = Math.random()*100+"vw";
  const dur = 8 + Math.random()*10;
  h.style.animationDuration = dur+"s";
  h.style.animationDelay = -Math.random()*dur+"s";
  h.style.fontSize = (14+Math.random()*22)+"px";
  return h;
}
function makePetal(){
  const p = document.createElement("div");
  p.className = "petal";
  p.style.left = Math.random()*100+"vw";
  const dur = 10 + Math.random()*14;
  p.style.animationDuration = dur+"s";
  p.style.animationDelay = -Math.random()*dur+"s";
  p.style.transform = `scale(${.6+Math.random()*.8})`;
  return p;
}

/* ---------- Letter typing ---------- */
let letterStarted = false;
function startLetterTyping(){
  if(letterStarted) return;
  const target = document.getElementById("letter-text");
  const io = new IntersectionObserver((entries)=>{
    if(entries[0].isIntersecting && !letterStarted){
      letterStarted = true;
      let i = 0;
      const speed = 28;
      const tick = () => {
        if(i < LETTER.length){
          target.textContent += LETTER[i++];
          setTimeout(tick, LETTER[i-1]==="\n"?140:speed);
        } else {
          document.getElementById("cursor").style.display="none";
        }
      };
      tick();
    }
  }, { threshold: .3 });
  io.observe(target);
}

/* ---------- Gallery ---------- */
function buildGallery(){
  const g = document.getElementById("gallery");
  PHOTOS.forEach((p, idx) => {
    const card = document.createElement("figure");
    card.className = "photo";
    card.innerHTML = `
      <img src="${p.url}" alt="${p.title}" class="photo-img" loading="lazy" />
      <figcaption class="photo-caption">
        <b>${p.emoji} ${p.title}</b>
        ${p.date ? `<span class="photo-date">${p.date}</span>` : ""}
      </figcaption>`;
    card.addEventListener("click", () => openLightbox(idx));
    g.appendChild(card);
  });

  // Ending message
  const ending = document.createElement("div");
  ending.className = "gallery-ending reveal";
  ending.textContent = GALLERY_ENDING;
  g.parentElement.appendChild(ending);

  // Lightbox
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.id = "lightbox";
  lb.innerHTML = `
    <button class="lightbox-close" aria-label="Close">×</button>
    <div class="lightbox-inner">
      <div class="lb-hearts" id="lb-hearts"></div>
      <img alt="Photo" />
      <div class="lb-caption glass">
        <h3 id="lb-title"></h3>
        <div id="lb-date" class="lb-date"></div>
        <p id="lb-memory" class="lb-memory"></p><span class="cursor" id="lb-cursor">|</span>
      </div>
    </div>`;
  document.body.appendChild(lb);
  lb.addEventListener("click", (e)=>{
    if(e.target===lb || e.target.classList.contains("lightbox-close")){
      lb.classList.remove("open");
      stopMemoryTyping();
    }
  });
}

let memoryTimer = null;
function stopMemoryTyping(){
  if(memoryTimer){ clearTimeout(memoryTimer); memoryTimer = null; }
  const hb = document.getElementById("lb-hearts");
  if(hb) hb.innerHTML = "";
}
function openLightbox(idx){
  const p = PHOTOS[idx];
  const lb = document.getElementById("lightbox");
  lb.querySelector("img").src = p.url;
  document.getElementById("lb-title").textContent = `${p.emoji} ${p.title}`;
  document.getElementById("lb-date").textContent = p.date || "";
  const target = document.getElementById("lb-memory");
  const cursor = document.getElementById("lb-cursor");
  target.textContent = "";
  cursor.style.display = "inline";
  lb.classList.add("open");
  stopMemoryTyping();

  // Floating hearts + sparkles inside lightbox
  const hb = document.getElementById("lb-hearts");
  for(let i=0;i<18;i++){
    const h = document.createElement("span");
    h.className = "lb-heart";
    h.textContent = Math.random()<0.5 ? "❤" : "✨";
    h.style.left = Math.random()*100+"%";
    const dur = 5 + Math.random()*6;
    h.style.animationDuration = dur+"s";
    h.style.animationDelay = -Math.random()*dur+"s";
    h.style.fontSize = (14+Math.random()*18)+"px";
    hb.appendChild(h);
  }

  // Typing
  let i = 0;
  const speed = 34;
  const tick = () => {
    if(i < p.memory.length){
      target.textContent += p.memory[i++];
      memoryTimer = setTimeout(tick, p.memory[i-1]==="\n" ? 220 : speed);
    } else {
      cursor.style.display = "none";
    }
  };
  tick();
}

/* ---------- Timeline ---------- */
function buildTimeline(){
  const t = document.getElementById("timeline");
  TIMELINE.forEach(item => {
    const el = document.createElement("div");
    el.className = "tl-item reveal";
    el.innerHTML = `<div class="tl-dot"></div>
      <div class="tl-card"><h4>${item.title}</h4>${item.date?`<div class="tl-date" style="font-family:var(--font-script);color:var(--rose);margin:.2rem 0 .6rem">${item.date}</div>`:""}<p>${item.text}</p></div>`;
    t.appendChild(el);
  });
}

/* ---------- Reasons ---------- */
function buildReasons(){
  const r = document.getElementById("reasons");
  REASONS.forEach((text, i) => {
    const el = document.createElement("div");
    el.className = "reason";
    el.textContent = "❤️ " + text;
    el.style.transitionDelay = (i*0.06)+"s";
    r.appendChild(el);
  });
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        Array.from(r.children).forEach(c=>c.classList.add("show"));
        io.disconnect();
      }
    });
  }, {threshold:.15});
  io.observe(r);
}

/* ---------- Wishes ---------- */
function buildWishes(){
  const w = document.getElementById("wishes");
  WISHES.forEach((text, i) => {
    const el = document.createElement("div");
    el.className = "wish";
    el.textContent = text;
    el.style.transitionDelay = (i*0.35)+"s";
    w.appendChild(el);
  });
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        Array.from(w.children).forEach(c=>c.classList.add("show"));
        io.disconnect();
      }
    });
  }, {threshold:.2});
  io.observe(w);
}

/* ---------- Scroll reveals ---------- */
function initReveals(){
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: .12 });
  els.forEach(el => io.observe(el));
}

/* ---------- Surprise: confetti + fireworks ---------- */
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
function resizeCanvas(){ canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resizeCanvas); resizeCanvas();

let particles = [];
let running = false;

function launchSurprise(){
  const msg = document.getElementById("surprise-msg");
  msg.classList.remove("hidden");
  requestAnimationFrame(()=>msg.classList.add("show"));

  for(let i=0;i<220;i++){
    particles.push(makeConfetti(innerWidth/2, innerHeight/2));
  }
  for(let k=0;k<6;k++){
    setTimeout(()=>fireworkBurst(
      innerWidth*(.15+Math.random()*.7),
      innerHeight*(.2+Math.random()*.4)
    ), k*500);
  }
  for(let i=0;i<40;i++){
    setTimeout(()=>{
      const r = document.createElement("div");
      r.textContent = "🌹";
      r.style.cssText = `position:fixed;top:-40px;left:${Math.random()*100}vw;font-size:${20+Math.random()*20}px;z-index:160;pointer-events:none;animation:petal-fall ${6+Math.random()*6}s linear forwards`;
      document.body.appendChild(r);
      setTimeout(()=>r.remove(), 12000);
    }, i*120);
  }

  if(!running){ running = true; loopFX(); }
}

function makeConfetti(x,y){
  const colors = ["#ff6fa5","#f5c96b","#c9b3ff","#ffb3d1","#ffffff","#e8b4a0"];
  return {
    x, y,
    vx: (Math.random()-.5)*10,
    vy: (Math.random()-1)*12 - 2,
    g: .25, life: 180,
    size: 4+Math.random()*6,
    color: colors[Math.floor(Math.random()*colors.length)],
    rot: Math.random()*Math.PI, vr: (Math.random()-.5)*.2,
    shape: "rect"
  };
}
function fireworkBurst(x,y){
  const hue = Math.floor(Math.random()*360);
  for(let i=0;i<80;i++){
    const a = (Math.PI*2)*(i/80);
    const s = 3 + Math.random()*4;
    particles.push({
      x,y,
      vx: Math.cos(a)*s, vy: Math.sin(a)*s,
      g:.05, life: 90,
      size: 2+Math.random()*2,
      color: `hsl(${hue+Math.random()*40},90%,${60+Math.random()*20}%)`,
      rot:0,vr:0, shape:"circle"
    });
  }
}

function loopFX(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p=>{
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life/120);
    ctx.fillStyle = p.color;
    ctx.translate(p.x,p.y);
    ctx.rotate(p.rot);
    if(p.shape==="rect"){ ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*.6); }
    else { ctx.beginPath(); ctx.arc(0,0,p.size,0,Math.PI*2); ctx.fill(); }
    ctx.restore();
  });
  if(particles.length>0){ requestAnimationFrame(loopFX); }
  else { running = false; ctx.clearRect(0,0,canvas.width,canvas.height); }
}

/* ---------- Forever section: extra magical effects (no audio) ---------- */
let foreverTriggered = false;
function triggerForever(){
  if(foreverTriggered) return; foreverTriggered = true;
  const glow = document.createElement("div");
  glow.className = "golden-glow";
  document.body.appendChild(glow);
  requestAnimationFrame(()=>glow.classList.add("on"));

  const heartsBox = document.getElementById("hearts");
  for(let i=0;i<40;i++) heartsBox.appendChild(makeHeart());

  for(let i=0;i<180;i++) particles.push(makeConfetti(innerWidth/2, innerHeight*0.6));
  for(let k=0;k<8;k++){
    setTimeout(()=>fireworkBurst(
      innerWidth*(.1+Math.random()*.8),
      innerHeight*(.15+Math.random()*.5)
    ), k*600);
  }
  const fw = setInterval(()=>{
    fireworkBurst(innerWidth*Math.random(), innerHeight*(.15+Math.random()*.4));
  }, 1400);
  setTimeout(()=>clearInterval(fw), 20000);

  if(!running){ running = true; loopFX(); }
}

function watchForeverSection(){
  const target = document.getElementById("forever-section");
  if(!target) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ triggerForever(); io.disconnect(); } });
  }, { threshold: .35 });
  io.observe(target);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  spawn("stars","star",120,makeStar);
  spawn("particles","particle",50,makeParticle);
  spawn("hearts","heart",22,makeHeart);
  spawn("petals","petal",25,makePetal);

  buildGallery();
  buildTimeline();
  buildReasons();
  buildWishes();

  document.getElementById("surprise-btn").addEventListener("click", launchSurprise);

  watchForeverSection();
  runCountdown();
});
