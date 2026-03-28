import { useState, useEffect, useRef } from "react";
import LoadingScreen from "./LoadingScreen";

/* ─── DATA ─────────────────────────────────────────────── */
const watches = [
  {
    id: 1, name: "Chronos Noir", brand: "VELMONT", price: 4850,
    tagline: "A Life Measured in Moments",
    story: "Forged from darkness, the Chronos Noir channels midnight elegance into a 42mm DLC case. Swiss automatic movement with a 72-hour power reserve.",
    accent: "#1a1a1a", badge: "BESTSELLER", category: "Dress",
    img: "data:image/jpeg;base64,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",
    heroImg: "data:image/jpeg;base64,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",
  },
  {
    id: 2, name: "Oceanic GMT", brand: "AQUARIS", price: 6200,
    tagline: "Depth Meets Precision",
    story: "300m water-resistant with a ceramic bezel and sapphire crystal. GMT complication for those who live across time zones.",
    accent: "#2a4a7a", badge: "NEW", category: "Sport",
    img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=85",
    heroImg: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1800&q=85",
  },
  {
    id: 3, name: "Solaire Tourbillon", brand: "LUMIÈRE", price: 28500,
    tagline: "Gravity, Defied",
    story: "Hand-finished tourbillon in 18k rose gold. Skeletonized dial revealing 120 hours of architectural horology at its finest.",
    accent: "#8a5a3a", badge: "LUXURY", category: "Tourbillon",
    img: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=900&q=85",
    heroImg: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=1800&q=85",
  },
  {
    id: 4, name: "Stealth Chrono", brand: "OMBRA", price: 3100,
    tagline: "Race Against Everything",
    story: "Titanium case with tachymeter bezel and racing-inspired pushers. 200m depth rating. Built for speed, worn for life.",
    accent: "#2a3a1a", badge: "SPORT", category: "Sport",
    img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=900&q=85",
    heroImg: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=1800&q=85",
  },
  {
    id: 5, name: "Heritage 1923", brand: "MOREAU", price: 9750,
    tagline: "A Century of Savoir-Faire",
    story: "Vintage-inspired dress watch with Grand Seiko movement and hand-engraved guilloche dial. Time, made timeless.",
    accent: "#5a4a2a", badge: "HERITAGE", category: "Dress",
    img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=900&q=85",
    heroImg: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1800&q=85",
  },
  {
  id: 6, name: "Arctic Moonphase", brand: "POLARIS", price: 12400,
  tagline: "Follow the Moon",
  story: "Moonphase complication with ice-blue fumé dial. Platinum case, limited to 200 pieces worldwide.",
  accent: "#2a3a5a", badge: "LIMITED", category: "GMT",
  img: "/arctic.jpg",
  heroImg: "/arctic.jpg",
  },
];

const categories = ["All", "Dress", "Sport", "GMT", "Tourbillon"];
const specs = [
  { l: "Case Material", v: "316L Steel / Titanium" },
  { l: "Movement", v: "Swiss Automatic" },
  { l: "Water Resistance", v: "100m / 330ft" },
  { l: "Crystal", v: "Anti-reflective Sapphire" },
  { l: "Strap", v: "Alligator Leather" },
  { l: "Warranty", v: "5-Year International" },
];
const marqueeItems = [
  "Swiss Craftsmanship","✦","Free Shipping Worldwide","✦","5-Year Warranty","✦",
  "30-Day Returns","✦","Limited Editions","✦","Certified Authentic","✦",
  "Swiss Craftsmanship","✦","Free Shipping Worldwide","✦","5-Year Warranty","✦",
  "30-Day Returns","✦","Limited Editions","✦","Certified Authentic","✦",
];

/* ─── STYLES ────────────────────────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@200;300;400;500&display=swap');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
:root{--cream:#F7F4EF;--warm:#EDE8DF;--dark:#111110;--mid:#6b6560;--gold:#C9A84C}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:#000;color:var(--dark);overflow-x:hidden}

/* ══ STOREFRONT ══ */
.sf{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
.sf-bg{position:absolute;inset:0;background:linear-gradient(180deg,#1a0f04,#0d0905 40%,#050301)}
.sf-stars{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 10% 15%,rgba(255,240,200,.6),transparent),radial-gradient(1px 1px at 25% 8%,rgba(255,240,200,.4),transparent),radial-gradient(1px 1px at 60% 10%,rgba(255,240,200,.7),transparent),radial-gradient(1px 1px at 75% 18%,rgba(255,240,200,.4),transparent),radial-gradient(1px 1px at 88% 12%,rgba(255,240,200,.6),transparent),radial-gradient(1px 1px at 5% 30%,rgba(255,240,200,.3),transparent),radial-gradient(1px 1px at 92% 25%,rgba(255,240,200,.5),transparent)}
.sf-street{position:absolute;bottom:0;left:0;right:0;height:35%;background:repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(255,255,255,.015) 40px,rgba(255,255,255,.015) 41px),repeating-linear-gradient(0deg,transparent,transparent 20px,rgba(255,255,255,.015) 20px,rgba(255,255,255,.015) 21px),linear-gradient(180deg,#1a1208,#0d0a06)}
.sf-building{position:relative;z-index:2;width:min(680px,94vw);display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 40px 80px rgba(0,0,0,.9))}
.sf-pediment{width:110%;height:70px;background:linear-gradient(180deg,#2a1f10,#1e1508);clip-path:polygon(5% 100%,50% 0%,95% 100%);position:relative}
.sf-pediment::after{content:'';position:absolute;bottom:-3px;left:-5%;right:-5%;height:3px;background:var(--gold);opacity:.6}
.sf-cornice{width:105%;height:18px;background:linear-gradient(180deg,#3a2a14,#1e1508);border-top:2px solid rgba(201,168,76,.4)}
.sf-facade{width:100%;background:linear-gradient(180deg,#1e1508,#150f06);border-left:3px solid rgba(201,168,76,.15);border-right:3px solid rgba(201,168,76,.15);padding:24px 32px 0;display:flex;flex-direction:column;align-items:center}
.sf-sign-plate{display:inline-block;background:linear-gradient(135deg,#1a1206,#2a1e0a 50%,#1a1206);border:1px solid rgba(201,168,76,.5);padding:12px 40px;position:relative;margin-bottom:20px}
.sf-sign-plate::before,.sf-sign-plate::after{content:'◆';position:absolute;top:50%;transform:translateY(-50%);color:var(--gold);font-size:8px;opacity:.7}
.sf-sign-plate::before{left:10px}.sf-sign-plate::after{right:10px}
.sf-brand-name{font-family:'Libre Baskerville',serif;font-size:clamp(28px,5vw,44px);font-weight:400;letter-spacing:.35em;color:var(--gold);text-transform:uppercase;line-height:1}
.sf-brand-sub{font-size:9px;letter-spacing:.5em;color:rgba(201,168,76,.6);text-transform:uppercase;margin-top:6px}
.sf-windows{display:flex;gap:16px;width:100%;justify-content:space-between;padding:0 8px}
.sf-win{flex:1;height:90px;background:linear-gradient(135deg,#0a1a2e,#0d1f3a 50%,#081526);border:1px solid rgba(201,168,76,.2);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.sf-win::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(50% - .5px),rgba(201,168,76,.15) calc(50% - .5px),rgba(201,168,76,.15) calc(50% + .5px),transparent calc(50% + .5px)),linear-gradient(180deg,transparent calc(50% - .5px),rgba(201,168,76,.15) calc(50% - .5px),rgba(201,168,76,.15) calc(50% + .5px),transparent calc(50% + .5px))}
.sf-win-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 120%,rgba(201,168,76,.12),transparent 70%);animation:wflicker 4s ease-in-out infinite}
.sf-win-icon{font-size:28px;filter:drop-shadow(0 0 8px rgba(201,168,76,.4));z-index:1;animation:wfloat 3s ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes wflicker{0%,100%{opacity:.8}50%{opacity:1}}
@keyframes wfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.sf-door-row{width:100%;display:flex;align-items:flex-end;justify-content:center}
.sf-col{width:30px;height:130px;background:linear-gradient(90deg,#1a1206,#2a1e0a 30%,#1a1206);border-top:3px solid rgba(201,168,76,.3);flex-shrink:0}
.sf-door-wrap{flex:1;display:flex;flex-direction:column;align-items:center;padding:0 20px}
.sf-arch{width:180px;height:40px;border:2px solid rgba(201,168,76,.25);border-bottom:none;border-radius:90px 90px 0 0;margin-bottom:-2px;position:relative}
.sf-arch::before{content:'';position:absolute;top:8px;left:50%;transform:translateX(-50%);width:6px;height:6px;border-radius:50%;background:var(--gold);opacity:.5;box-shadow:0 0 8px var(--gold)}
.sf-door{width:160px;height:220px;position:relative;cursor:pointer;perspective:800px}
.sf-door-frame{position:absolute;inset:0;border:3px solid rgba(201,168,76,.35);pointer-events:none;z-index:3}
.sf-door-panel{position:absolute;inset:4px;background:linear-gradient(160deg,#1a1006,#110c04 60%,#0d0902);transform-origin:left center;transition:transform 1.2s cubic-bezier(.4,0,.2,1);transform-style:preserve-3d;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.sf-door:hover .sf-door-panel{transform:perspective(800px) rotateY(-35deg)}
.sf-door.opening .sf-door-panel{transform:perspective(800px) rotateY(-80deg)}
.sf-door-upper,.sf-door-lower{width:80%;border:1px solid rgba(201,168,76,.2);position:relative}
.sf-door-upper{height:80px}.sf-door-lower{height:60px}
.sf-door-upper::before,.sf-door-lower::before{content:'';position:absolute;inset:4px;border:1px solid rgba(201,168,76,.1)}
.sf-door-knob{position:absolute;right:18px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e8c87a,#8a6820);box-shadow:0 0 8px rgba(201,168,76,.5);z-index:5}
.sf-door-reveal{position:absolute;inset:4px;background:radial-gradient(ellipse at center,#2a1f0f,#1a1208 40%,#0d0904);display:flex;align-items:center;justify-content:center;z-index:1}
.sf-door-reveal::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center bottom,rgba(201,168,76,.15),transparent 70%)}
.sf-enter-txt{text-align:center;z-index:2}
.sf-enter-txt span{display:block;font-size:8px;letter-spacing:.4em;color:rgba(201,168,76,.7);text-transform:uppercase;animation:spulse 2s ease-in-out infinite}
.sf-enter-txt .arrow{font-size:20px;color:var(--gold);opacity:.8;display:block;margin-top:4px}
@keyframes spulse{0%,100%{opacity:.6}50%{opacity:1}}
.sf-door-light{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:200px;height:30px;background:radial-gradient(ellipse at center,rgba(201,168,76,.15),transparent 70%);pointer-events:none}
.sf-steps{width:110%;display:flex;flex-direction:column;align-items:center}
.sf-step{background:linear-gradient(180deg,#1e1508,#150f06);border-top:1px solid rgba(201,168,76,.15)}
.sf-step-1{width:100%;height:14px}.sf-step-2{width:106%;height:12px}.sf-step-3{width:112%;height:10px}
.sf-lamps{position:absolute;bottom:33%;left:0;right:0;display:flex;justify-content:space-between;padding:0 calc(50% - 340px);pointer-events:none;z-index:3}
.sf-lamp{display:flex;flex-direction:column;align-items:center;position:relative}
.sf-lamp-post{width:4px;height:80px;background:linear-gradient(90deg,#2a1f0a,#4a3518,#2a1f0a)}
.sf-lamp-head{width:24px;height:24px;background:radial-gradient(circle at 50% 30%,#fff8e0,#f0d060 30%,#c8941a);border-radius:50%;box-shadow:0 0 20px rgba(255,220,80,.6),0 0 40px rgba(255,200,50,.3);animation:lflicker 3s ease-in-out infinite}
.sf-lamp-glow{position:absolute;bottom:0;width:120px;height:120px;background:radial-gradient(ellipse at 50% 20%,rgba(255,200,50,.12),transparent 70%);pointer-events:none}
@keyframes lflicker{0%,100%{box-shadow:0 0 20px rgba(255,220,80,.6),0 0 40px rgba(255,200,50,.3)}66%{box-shadow:0 0 25px rgba(255,220,80,.7),0 0 50px rgba(255,200,50,.35)}}
.sf-cta{position:absolute;bottom:32px;left:50%;transform:translateX(-50%);z-index:10;text-align:center}
.sf-hint{font-size:9px;letter-spacing:.5em;color:rgba(201,168,76,.5);text-transform:uppercase;animation:spulse 2s ease-in-out infinite}
.sf.exit{animation:sfExit .9s cubic-bezier(.4,0,.2,1) forwards;animation-delay:1s}
@keyframes sfExit{0%{opacity:1;transform:scale(1)}60%{opacity:1;transform:scale(1.05)}100%{opacity:0;transform:scale(1.15);pointer-events:none}}

/* ══ STORE — Moooi layout ══ */
.store{background:var(--cream);min-height:100vh;opacity:0;transition:opacity .9s ease 1.8s}
.store.in{opacity:1}

/* NAV */
.mnav{position:fixed;top:0;left:0;right:0;z-index:80;display:flex;align-items:center;justify-content:space-between;padding:0 48px;height:64px;background:rgba(247,244,239,.95);backdrop-filter:blur(12px);border-bottom:1px solid rgba(0,0,0,.07)}
.mnav-logo{font-family:'Libre Baskerville',serif;font-size:20px;letter-spacing:.22em;color:var(--dark);text-transform:uppercase;cursor:pointer;user-select:none}
.mnav-links{display:flex;gap:36px;list-style:none}
.mnav-links a{font-size:11px;letter-spacing:.18em;color:var(--mid);text-decoration:none;text-transform:uppercase;transition:color .2s}
.mnav-links a:hover{color:var(--dark)}
.mnav-bag{font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:var(--dark);cursor:pointer;border:1px solid rgba(0,0,0,.2);padding:8px 20px;background:transparent;font-family:'DM Sans',sans-serif;transition:all .25s}
.mnav-bag:hover{background:var(--dark);color:var(--cream)}

/* HERO */
.mhero{position:relative;width:100%;height:100vh;overflow:hidden;display:flex;align-items:flex-end}
.mhero-img{position:absolute;inset:0;background-size:cover;background-position:center;transform:scale(1.06);transition:transform 10s ease}
.mhero-img.zoomed{transform:scale(1)}
.mhero-scrim{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.7) 0%,rgba(0,0,0,.1) 55%,transparent 100%)}
.mhero-content{position:relative;z-index:2;padding:0 72px 80px;max-width:800px}
.mhero-eyebrow{font-size:10px;letter-spacing:.5em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-bottom:18px}
.mhero-title{font-family:'Libre Baskerville',serif;font-size:clamp(44px,6.5vw,84px);font-weight:400;color:#fff;line-height:1.04;margin-bottom:24px}
.mhero-title em{font-style:italic}
.mhero-sub{font-size:13px;letter-spacing:.06em;color:rgba(255,255,255,.6);line-height:1.95;margin-bottom:40px;max-width:460px}
.mhero-btn{display:inline-flex;align-items:center;gap:12px;font-size:10px;letter-spacing:.35em;text-transform:uppercase;color:#fff;border:1px solid rgba(255,255,255,.45);padding:14px 34px;cursor:pointer;background:transparent;font-family:'DM Sans',sans-serif;transition:all .3s}
.mhero-btn:hover{background:rgba(255,255,255,.1);border-color:#fff;gap:20px}

/* CATEGORY STRIP */
.mcat{background:var(--cream);padding:60px 64px 44px;border-bottom:1px solid rgba(0,0,0,.07)}
.mcat-lbl{font-size:9px;letter-spacing:.45em;text-transform:uppercase;color:var(--mid);margin-bottom:28px}
.mcat-row{display:flex;gap:16px;overflow-x:auto;padding-bottom:4px}
.mcat-item{flex-shrink:0;width:176px;cursor:pointer;border:1px solid transparent;transition:border-color .25s}
.mcat-item.on{border-color:var(--dark)}
.mcat-img{width:100%;aspect-ratio:4/3;overflow:hidden;background:#e0dbd3}
.mcat-img img{width:100%;height:100%;object-fit:cover;filter:grayscale(8%);transition:transform .55s}
.mcat-item:hover .mcat-img img{transform:scale(1.06)}
.mcat-name{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--dark);padding:10px 0 2px}
.mcat-ct{font-size:9px;color:var(--mid)}

/* EDITORIAL STORIES */
.mstories{display:flex;flex-direction:column}
.mstory{display:grid;grid-template-columns:1fr 1fr;min-height:600px}
.mstory.rev{direction:rtl}
.mstory.rev>*{direction:ltr}
.mstory-img{overflow:hidden;position:relative}
.mstory-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .9s cubic-bezier(.4,0,.2,1)}
.mstory:hover .mstory-img img{transform:scale(1.04)}
.mstory-txt{display:flex;flex-direction:column;justify-content:center;padding:80px 70px;background:var(--warm)}
.mstory.alt .mstory-txt{background:#ECEAE5}
.mstory-eye{font-size:9px;letter-spacing:.45em;text-transform:uppercase;color:var(--mid);margin-bottom:22px}
.mstory-title{font-family:'Libre Baskerville',serif;font-size:clamp(30px,3.2vw,50px);font-weight:400;line-height:1.1;color:var(--dark);margin-bottom:16px}
.mstory-title em{font-style:italic}
.mstory-price{font-size:22px;font-weight:300;color:var(--mid);letter-spacing:.04em;margin-bottom:18px}
.mstory-body{font-size:13px;line-height:2;color:var(--mid);margin-bottom:38px;max-width:380px}
.mstory-link{display:inline-flex;align-items:center;gap:14px;font-size:10px;letter-spacing:.35em;text-transform:uppercase;color:var(--dark);cursor:pointer;border-bottom:1px solid var(--dark);padding-bottom:4px;width:fit-content;transition:gap .3s}
.mstory-link:hover{gap:24px}

/* MARQUEE */
.mmarq{background:var(--dark);color:var(--cream);padding:20px 0;overflow:hidden;white-space:nowrap}
.mmarq-inner{display:inline-flex;gap:56px;animation:marqScroll 24s linear infinite}
.mmarq-item{font-size:11px;letter-spacing:.35em;text-transform:uppercase;opacity:.55;flex-shrink:0}
.mmarq-dot{color:var(--gold);opacity:1 !important}
@keyframes marqScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}

/* GRID */
.mgrid-sec{padding:88px 64px;background:var(--cream)}
.mgrid-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:52px}
.mgrid-title{font-family:'Libre Baskerville',serif;font-size:38px;font-weight:400;color:var(--dark)}
.mgrid-filt{display:flex}
.mfbtn{font-size:10px;letter-spacing:.2em;text-transform:uppercase;padding:8px 20px;border:1px solid rgba(0,0,0,.15);margin-left:-1px;background:transparent;cursor:pointer;color:var(--mid);font-family:'DM Sans',sans-serif;transition:all .2s}
.mfbtn:first-child{margin-left:0}
.mfbtn.on{background:var(--dark);color:var(--cream);border-color:var(--dark);z-index:1}
.mfbtn:hover:not(.on){color:var(--dark);border-color:rgba(0,0,0,.4)}
.mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.mcard{overflow:hidden;cursor:pointer;background:var(--warm);transition:box-shadow .35s}
.mcard:hover{box-shadow:0 24px 64px rgba(0,0,0,.13);z-index:2}
.mcard-img{width:100%;aspect-ratio:3/4;overflow:hidden;background:#e0dbd3}
.mcard-img img{width:100%;height:100%;object-fit:cover;transition:transform .75s cubic-bezier(.4,0,.2,1);filter:saturate(.88)}
.mcard:hover .mcard-img img{transform:scale(1.07)}
.mcard-body{padding:22px 26px 30px}
.mcard-badge{display:inline-block;font-size:8px;letter-spacing:.35em;text-transform:uppercase;border:1px solid currentColor;padding:3px 10px;margin-bottom:12px}
.mcard-brand{font-size:9px;letter-spacing:.35em;text-transform:uppercase;color:var(--mid);margin-bottom:6px}
.mcard-name{font-family:'Libre Baskerville',serif;font-size:22px;font-weight:400;color:var(--dark);margin-bottom:8px;line-height:1.1}
.mcard-price{font-size:14px;color:var(--mid);letter-spacing:.07em;margin-bottom:14px}
.mcard-cta{display:flex;align-items:center;gap:10px;font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:var(--dark);opacity:0;transform:translateY(6px);transition:all .35s}
.mcard:hover .mcard-cta{opacity:1;transform:translateY(0)}
.mcard-cta-line{flex:1;height:1px;background:var(--dark)}

/* BANNER */
.mbanner{position:relative;height:500px;overflow:hidden;display:flex;align-items:center;justify-content:center}
.mbanner-img{position:absolute;inset:0;background-size:cover;background-position:center 30%}
.mbanner-scrim{position:absolute;inset:0;background:rgba(0,0,0,.45)}
.mbanner-content{position:relative;z-index:2;text-align:center;max-width:580px;padding:0 32px}
.mbanner-lbl{font-size:9px;letter-spacing:.5em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-bottom:20px}
.mbanner-title{font-family:'Libre Baskerville',serif;font-size:clamp(30px,5vw,58px);color:#fff;font-weight:400;line-height:1.1;margin-bottom:36px}
.mbanner-btn{font-size:10px;letter-spacing:.35em;text-transform:uppercase;color:#fff;border:1px solid rgba(255,255,255,.55);padding:14px 40px;background:transparent;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .3s}
.mbanner-btn:hover{background:rgba(255,255,255,.1);border-color:#fff}

/* FOOTER */
.mfooter{background:#111;color:rgba(255,255,255,.35);padding:64px}
.mfooter-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:56px}
.mfooter-logo{font-family:'Libre Baskerville',serif;font-size:22px;letter-spacing:.22em;color:rgba(255,255,255,.65);text-transform:uppercase}
.mfooter-cols{display:flex;gap:64px}
.mfooter-col h4{font-size:9px;letter-spacing:.35em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-bottom:18px}
.mfooter-col ul{list-style:none;display:flex;flex-direction:column;gap:12px}
.mfooter-col li{font-size:11px;letter-spacing:.1em;cursor:pointer;transition:color .2s}
.mfooter-col li:hover{color:rgba(255,255,255,.7)}
.mfooter-btm{border-top:1px solid rgba(255,255,255,.07);padding-top:28px;font-size:9px;letter-spacing:.25em;text-transform:uppercase;display:flex;justify-content:space-between}

/* BUY */
.buy{background:var(--cream);min-height:100vh}
.buy-nav{position:sticky;top:0;z-index:80;background:rgba(247,244,239,.95);backdrop-filter:blur(12px);border-bottom:1px solid rgba(0,0,0,.07);display:flex;align-items:center;justify-content:space-between;padding:0 48px;height:64px}
.buy-back{display:flex;align-items:center;gap:10px;font-size:10px;letter-spacing:.25em;text-transform:uppercase;color:var(--mid);cursor:pointer;border:none;background:transparent;font-family:'DM Sans',sans-serif;transition:color .2s}
.buy-back:hover{color:var(--dark)}
.buy-nav-logo{font-family:'Libre Baskerville',serif;font-size:18px;letter-spacing:.2em;color:var(--dark);text-transform:uppercase;cursor:pointer}
.buy-body{display:grid;grid-template-columns:55% 45%;min-height:calc(100vh - 64px)}
.buy-gal{position:sticky;top:64px;height:calc(100vh - 64px);overflow:hidden;position:relative}
.buy-gal img{width:100%;height:100%;object-fit:cover;display:block}
.buy-thumbs{position:absolute;bottom:24px;left:24px;display:flex;gap:8px}
.buy-thumb{width:58px;height:58px;border:2px solid transparent;overflow:hidden;cursor:pointer;transition:border-color .25s}
.buy-thumb.on{border-color:var(--dark)}
.buy-thumb img{width:100%;height:100%;object-fit:cover}
.buy-info{padding:72px 60px 88px;overflow-y:auto}
.buy-eye{font-size:9px;letter-spacing:.45em;text-transform:uppercase;color:var(--mid);margin-bottom:14px}
.buy-name{font-family:'Libre Baskerville',serif;font-size:clamp(30px,3.5vw,48px);font-weight:400;color:var(--dark);line-height:1.05;margin-bottom:10px}
.buy-tagline{font-size:14px;font-style:italic;color:var(--mid);margin-bottom:30px;font-family:'Libre Baskerville',serif}
.buy-rule{height:1px;background:rgba(0,0,0,.1);margin-bottom:30px}
.buy-price{font-size:34px;font-weight:300;letter-spacing:.04em;color:var(--dark);margin-bottom:6px}
.buy-price-note{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--mid);margin-bottom:38px}
.buy-story-lbl{font-size:9px;letter-spacing:.4em;text-transform:uppercase;color:var(--mid);margin-bottom:12px}
.buy-story{font-size:13px;line-height:2;color:var(--mid);margin-bottom:38px}
.buy-specs{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(0,0,0,.08);margin-bottom:38px;border:1px solid rgba(0,0,0,.08)}
.buy-spec{padding:14px 18px;background:var(--warm)}
.buy-spec-l{font-size:8px;letter-spacing:.3em;text-transform:uppercase;color:var(--mid);margin-bottom:4px}
.buy-spec-v{font-size:12px;letter-spacing:.06em;color:var(--dark)}
.buy-size-lbl{font-size:9px;letter-spacing:.35em;text-transform:uppercase;color:var(--mid);margin-bottom:12px}
.buy-sizes{display:flex;gap:8px;margin-bottom:38px}
.sz-opt{padding:10px 18px;border:1px solid rgba(0,0,0,.15);background:transparent;font-size:11px;letter-spacing:.12em;cursor:pointer;font-family:'DM Sans',sans-serif;color:var(--mid);transition:all .2s}
.sz-opt.on{border-color:var(--dark);color:var(--dark);background:rgba(0,0,0,.04)}
.sz-opt:hover:not(.on){border-color:rgba(0,0,0,.4);color:var(--dark)}
.buy-acts{display:flex;flex-direction:column;gap:12px;margin-bottom:32px}
.btn-buy{width:100%;padding:18px;background:var(--dark);color:var(--cream);border:none;font-size:10px;letter-spacing:.35em;text-transform:uppercase;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:500;transition:background .25s}
.btn-buy:hover{background:#222}
.btn-wish{width:100%;padding:17px;background:transparent;color:var(--dark);border:1px solid rgba(0,0,0,.2);font-size:10px;letter-spacing:.35em;text-transform:uppercase;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .25s}
.btn-wish:hover{border-color:var(--dark);background:rgba(0,0,0,.03)}
.buy-bdgs{display:flex;gap:24px;padding-top:24px;border-top:1px solid rgba(0,0,0,.07);flex-wrap:wrap}
.buy-bdg{display:flex;align-items:center;gap:8px;font-size:9px;letter-spacing:.15em;text-transform:uppercase;color:var(--mid)}
.bdg-dot{width:4px;height:4px;border-radius:50%;background:var(--dark);opacity:.35;flex-shrink:0}

/* TOAST */
.toast{position:fixed;bottom:36px;right:36px;z-index:300;background:var(--dark);color:var(--cream);padding:16px 28px;border-left:3px solid var(--gold);animation:toastIn .4s cubic-bezier(.4,0,.2,1);box-shadow:0 12px 40px rgba(0,0,0,.25)}
.toast-t{font-size:10px;letter-spacing:.3em;text-transform:uppercase;margin-bottom:4px}
.toast-s{font-size:9px;letter-spacing:.15em;color:rgba(255,255,255,.45)}
@keyframes toastIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}

/* REVEAL */
.reveal{opacity:0;transform:translateY(36px);transition:opacity .85s ease,transform .85s ease}
.reveal.shown{opacity:1;transform:none}

@media(max-width:900px){
  .mnav{padding:0 24px}.mnav-links{display:none}
  .mhero-content{padding:0 28px 56px}
  .mcat{padding:40px 24px 32px}.mcat-row{gap:12px}
  .mstory{grid-template-columns:1fr;min-height:auto}.mstory.rev{direction:ltr}
  .mstory-img{height:300px}.mstory-txt{padding:48px 28px}
  .mgrid-sec{padding:60px 24px}.mgrid{grid-template-columns:1fr 1fr}
  .mgrid-hd{flex-direction:column;align-items:flex-start;gap:20px}
  .mbanner{height:340px}
  .mfooter{padding:40px 28px}.mfooter-top{flex-direction:column;gap:36px}.mfooter-cols{flex-wrap:wrap;gap:32px}
  .buy-nav{padding:0 24px}
  .buy-body{grid-template-columns:1fr}
  .buy-gal{position:relative;top:0;height:80vw}
  .buy-info{padding:40px 28px 64px}
}
`;

/* ─── REVEAL HOOK ───────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("shown")),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ─── STOREFRONT ────────────────────────────────────────── */
function Storefront({ onEnter }) {
  const [opening, setOpening] = useState(false);
  const enter = () => { setOpening(true); setTimeout(onEnter, 1900); };
  return (
    <div className={`sf${opening ? " exit" : ""}`}>
      <div className="sf-bg" /><div className="sf-stars" /><div className="sf-street" />
      <div className="sf-lamps">
        {[0,1].map(i => (
          <div className="sf-lamp" key={i}>
            <div className="sf-lamp-head" />
            <div className="sf-lamp-post" />
            <div className="sf-lamp-glow" />
          </div>
        ))}
      </div>
      <div className="sf-building">
        <div className="sf-pediment" /><div className="sf-cornice" />
        <div className="sf-facade">
          <div className="sf-sign-plate">
            <div className="sf-brand-name">Velmont</div>
            <div className="sf-brand-sub">Horlogerie · Est. 1887</div>
          </div>
          <div className="sf-windows">
            {["⌚","🕰️","⌚"].map((ic,i) => (
              <div className="sf-win" key={i}>
                <div className="sf-win-glow" />
                <div className="sf-win-icon" style={{"--d":`${i*.7}s`}}>{ic}</div>
              </div>
            ))}
          </div>
          <div className="sf-door-row">
            <div className="sf-col" />
            <div className="sf-door-wrap">
              <div className="sf-arch" />
              <div className={`sf-door${opening?" opening":""}`} onClick={enter}>
                <div className="sf-door-frame" />
                <div className="sf-door-panel">
                  <div className="sf-door-upper" /><div className="sf-door-lower" />
                  <div className="sf-door-knob" />
                </div>
                <div className="sf-door-reveal">
                  <div className="sf-enter-txt">
                    <span>Enter Boutique</span><span className="arrow">→</span>
                  </div>
                </div>
                <div className="sf-door-light" />
              </div>
            </div>
            <div className="sf-col" />
          </div>
        </div>
        <div className="sf-steps">
          <div className="sf-step sf-step-1" /><div className="sf-step sf-step-2" /><div className="sf-step sf-step-3" />
        </div>
      </div>
      <div className="sf-cta"><div className="sf-hint">Click the door to enter</div></div>
    </div>
  );
}

/* ─── STORE ─────────────────────────────────────────────── */
function Store({ onBuy, visible }) {
  const [cat, setCat] = useState("All");
  const heroRef = useRef(null);
  useReveal();

  useEffect(() => {
    const t = setTimeout(() => heroRef.current?.classList.add("zoomed"), 300);
    return () => clearTimeout(t);
  }, []);

  const filtered = cat === "All" ? watches : watches.filter(w => w.category === cat);

  return (
    <div className={`store${visible ? " in" : ""}`}>
      {/* NAV */}
      <nav className="mnav">
        <div className="mnav-logo">Velmont</div>
        <ul className="mnav-links">
          {["Collection","Heritage","Craftsmanship","Boutiques"].map(l => <li key={l}><a href="#">{l}</a></li>)}
        </ul>
        <button className="mnav-bag">Atelier ✦ 0</button>
      </nav>

      {/* FULL-BLEED HERO */}
      <section className="mhero">
        <div className="mhero-img" ref={heroRef}
          style={{ backgroundImage:`url(${watches[2].heroImg})` }} />
        <div className="mhero-scrim" />
        <div className="mhero-content">
          <div className="mhero-eyebrow">Spring · Summer Collection 2026</div>
          <h1 className="mhero-title">Time,<br /><em>Elevated.</em></h1>
          <p className="mhero-sub">Each timepiece is a declaration of taste, precision, and enduring craft. Wear what endures.</p>
          <button className="mhero-btn"
            onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior:"smooth" })}>
            Explore Collection →
          </button>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <div className="mcat">
        <div className="mcat-lbl">Shop by Category</div>
        <div className="mcat-row">
          {categories.map((c, i) => (
            <div key={c} className={`mcat-item${cat===c?" on":""}`} onClick={() => setCat(c)}>
              <div className="mcat-img">
                <img src={watches[i % watches.length].img} alt={c} loading="lazy" />
              </div>
              <div className="mcat-name">{c}</div>
              <div className="mcat-ct">
                {c==="All" ? `${watches.length} pieces` : `${watches.filter(w=>w.category===c).length} pieces`}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EDITORIAL STORIES — 3 alternating */}
      <section className="mstories">
        {watches.slice(0,3).map((w,i) => (
          <div key={w.id} className={`mstory reveal${i%2===1?" rev alt":""}`}>
            <div className="mstory-img">
              <img src={w.heroImg} alt={w.name} loading="lazy" />
            </div>
            <div className="mstory-txt">
              <div className="mstory-eye">{w.brand} · {w.badge}</div>
              <h2 className="mstory-title"><em>{w.name}</em></h2>
              <div className="mstory-price">${w.price.toLocaleString()}</div>
              <p className="mstory-body">{w.story}</p>
              <div className="mstory-link" onClick={() => onBuy(w)}>
                Discover the timepiece →
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* MARQUEE */}
      <div className="mmarq">
        <div className="mmarq-inner">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={`mmarq-item${item==="✦"?" mmarq-dot":""}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* COLLECTION GRID */}
      <section className="mgrid-sec" id="collection">
        <div className="mgrid-hd">
          <h2 className="mgrid-title reveal">The Collection</h2>
          <div className="mgrid-filt">
            {categories.map(c => (
              <button key={c} className={`mfbtn${cat===c?" on":""}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="mgrid">
          {filtered.map(w => (
            <div key={w.id} className="mcard reveal" onClick={() => onBuy(w)}>
              <div className="mcard-img">
                <img src={w.img} alt={w.name} loading="lazy" />
              </div>
              <div className="mcard-body">
                <div className="mcard-badge" style={{ color: w.accent }}>{w.badge}</div>
                <div className="mcard-brand">{w.brand}</div>
                <div className="mcard-name">{w.name}</div>
                <div className="mcard-price">${w.price.toLocaleString()}</div>
                <div className="mcard-cta">View timepiece <div className="mcard-cta-line" /> →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FULL-BLEED BANNER CTA */}
      <div className="mbanner reveal">
        <div className="mbanner-img" style={{ backgroundImage:`url(${watches[5].heroImg})` }} />
        <div className="mbanner-scrim" />
        <div className="mbanner-content">
          <div className="mbanner-lbl">Limited Edition · 200 Pieces</div>
          <h3 className="mbanner-title">A Life<br /><em>Extraordinary</em></h3>
          <button className="mbanner-btn" onClick={() => onBuy(watches[5])}>
            Discover Arctic Moonphase →
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="mfooter">
        <div className="mfooter-top">
          <div className="mfooter-logo">Velmont</div>
          <div className="mfooter-cols">
            {[
              { h:"Collection", items:["Dress","Sport","GMT","Tourbillon","Limited"] },
              { h:"Maison",     items:["Heritage","Craftsmanship","Atelier","Press"] },
              { h:"Service",   items:["Shipping","Returns","Warranty","FAQ","Contact"] },
            ].map(col => (
              <div key={col.h} className="mfooter-col">
                <h4>{col.h}</h4>
                <ul>{col.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mfooter-btm">
          <span>© 2026 Velmont Horlogerie · Geneva</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </footer>
    </div>
  );
}

/* ─── BUY PAGE ──────────────────────────────────────────── */
function BuyPage({ watch, onBack, onToast }) {
  const [size, setSize] = useState("42mm");
  const [thumb, setThumb] = useState(0);
  useReveal();

  return (
    <div className="buy">
      <div className="buy-nav">
        <button className="buy-back" onClick={onBack}>← Back to Collection</button>
        <div className="buy-nav-logo">Velmont</div>
        <div style={{ width:180 }} />
      </div>
      <div className="buy-body">
        {/* Gallery */}
        <div className="buy-gal" style={{ position:"sticky", top:64, height:"calc(100vh - 64px)" }}>
          <img src={watch.img} alt={watch.name} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
          <div className="buy-thumbs">
            {[0,1,2].map(i => (
              <div key={i} className={`buy-thumb${thumb===i?" on":""}`} onClick={() => setThumb(i)}>
                <img src={watch.img} alt="" />
              </div>
            ))}
          </div>
        </div>
        {/* Info */}
        <div className="buy-info">
          <div className="buy-eye">{watch.brand} · {watch.badge}</div>
          <h1 className="buy-name">{watch.name}</h1>
          <div className="buy-tagline">{watch.tagline}</div>
          <div className="buy-rule" />
          <div className="buy-price">${watch.price.toLocaleString()}</div>
          <div className="buy-price-note">USD · Taxes & duties included</div>

          <div className="buy-story-lbl">About this Timepiece</div>
          <p className="buy-story">{watch.story}</p>

          <div className="buy-specs">
            {specs.map(s => (
              <div key={s.l} className="buy-spec">
                <div className="buy-spec-l">{s.l}</div>
                <div className="buy-spec-v">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="buy-size-lbl">Case Size</div>
          <div className="buy-sizes">
            {["38mm","40mm","42mm","44mm"].map(sz => (
              <button key={sz} className={`sz-opt${size===sz?" on":""}`} onClick={() => setSize(sz)}>{sz}</button>
            ))}
          </div>

          <div className="buy-acts">
            <button className="btn-buy" onClick={() => onToast("Added to Atelier", `${watch.name} · ${size}`)}>
              Reserve This Timepiece
            </button>
            <button className="btn-wish" onClick={() => onToast("Saved to Wishlist", watch.name)}>
              Add to Wishlist
            </button>
          </div>
          <div className="buy-bdgs">
            {["5-Year Warranty","Free Shipping","30-Day Returns"].map(b => (
              <div key={b} className="buy-bdg"><div className="bdg-dot" />{b}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── APP ROOT ──────────────────────────────────────────── */
export default function App() {
  const [scene, setScene]    = useState("loading");
  const [watch, setWatch]    = useState(null);
  const [storeVis, setStoreVis] = useState(false);
  const [toast, setToast]    = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    setTimeout(() => setScene("sf"), 3000);
  }, []);

  const enterStore = () => {
    setScene("store");
    setTimeout(() => setStoreVis(true), 60);
  };
  const openBuy = (w) => { setWatch(w); setScene("buy"); window.scrollTo(0,0); };
  const showToast = (t, s) => {
    setToast({ t, s });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  };

  return (
    <>
      <style>{css}</style>
      {scene === "loading" && <LoadingScreen />}
      {scene === "sf" && <Storefront onEnter={enterStore} />}
      {scene === "store" && <Store onBuy={openBuy} visible={storeVis} />}
      {scene === "buy" && watch && (
        <BuyPage watch={watch} onBack={() => { setScene("store"); window.scrollTo(0,0); }} onToast={showToast} />
      )}
      {toast && (
        <div className="toast">
          <div className="toast-t">{toast.t}</div>
          <div className="toast-s">{toast.s}</div>
        </div>
      )}
    </>
  );
}
