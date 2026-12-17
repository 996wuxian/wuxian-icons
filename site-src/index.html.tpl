<!doctype html>
<html lang="zh-CN" data-theme="light" data-view="lens">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>wuxian icons · 2.5.6</title>
<link rel="icon" type="image/x-icon" href="%%FAVICON_ICO%%">
<script>
(()=>{try{
  const t=localStorage.getItem('wuxian-icons:theme:v3');
  if(t==='dark'||t==='light')document.documentElement.dataset.theme=t;
  const v=localStorage.getItem('wuxian-icons:view:v3');
  if(v==='lens'||v==='grid')document.documentElement.dataset.view=v;
}catch{}})();
</script>
<style>
/* ==========================================================================
   Wuxian Icons — Warm Paper Craft Studio UI (Unified with wuxian & PixPress)
   ========================================================================== */
:root{
  color-scheme:light;
  --font-sans:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --font-mono:"JetBrains Mono","Cascadia Code",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;

  --bg:#f5efe4;
  --bg-grad:linear-gradient(145deg,#fbf8f1 0%,#f5efe4 52%,#ece2d0 100%);
  --bg-dot:rgba(76,59,43,.11);
  --bg-glow:radial-gradient(75% 55% at 50% -12%,rgba(232,164,84,.22),transparent 72%);

  --surface:rgba(255,253,248,.84);
  --surface-strong:rgba(255,253,248,.96);
  --surface-2:rgba(245,239,228,.74);
  --surface-hover:rgba(200,90,50,.08);
  --surface-active:rgba(200,90,50,.14);

  --ink:#241f1b;
  --ink-2:#5c5248;
  --ink-3:#8a7d70;
  --ink-inv:#fffdf9;

  --line:rgba(76,59,43,.13);
  --line-strong:rgba(76,59,43,.24);

  /* Signature warm studio terracotta, amber & sage */
  --accent:#c85a32;
  --accent-hover:#ad4925;
  --accent-depth:#953b1c;
  --accent-soft:rgba(200,90,50,.11);
  --amber:#e2a43b;
  --sage:#58755b;
  --sage-soft:rgba(88,117,91,.13);
  --motion-ink:#c85a32;

  --shadow-card:0 12px 34px -16px rgba(68,48,28,.16),0 2px 6px rgba(68,48,28,.05);
  --shadow-card-hover:0 20px 44px -16px rgba(68,48,28,.22),0 4px 12px rgba(68,48,28,.07);
  --shadow-nav:0 14px 34px -16px rgba(68,48,28,.2),0 2px 6px rgba(68,48,28,.05);
  --shadow-sheet:0 24px 64px -16px rgba(68,48,28,.28),0 4px 14px rgba(68,48,28,.08);
  --ease:cubic-bezier(.22,1,.36,1);

  font:14px/1.5 var(--font-sans);
  color:var(--ink);
  background:var(--bg);
}

:root[data-theme="dark"]{
  color-scheme:dark;
  --bg:#0b0c10;
  --bg-grad:linear-gradient(155deg,#0b0c10 0%,#101218 52%,#151821 100%);
  --bg-dot:rgba(255,255,255,.075);
  --bg-glow:radial-gradient(70% 52% at 50% -14%,rgba(242,130,90,.16),rgba(99,115,155,.07) 48%,transparent 74%);

  --surface:rgba(23,26,33,.84);
  --surface-strong:rgba(31,35,44,.94);
  --surface-2:rgba(16,19,25,.76);
  --surface-hover:rgba(242,130,90,.1);
  --surface-active:rgba(242,130,90,.18);

  --ink:#f4f5f7;
  --ink-2:#b8bec9;
  --ink-3:#7f8796;
  --ink-inv:#141210;

  --line:rgba(255,255,255,.09);
  --line-strong:rgba(255,255,255,.18);

  --accent:#f2825a;
  --accent-hover:#ff946e;
  --accent-depth:#a34625;
  --accent-soft:rgba(242,130,90,.16);
  --amber:#f5c563;
  --sage:#7dd3a8;
  --sage-soft:rgba(125,211,168,.15);
  --motion-ink:#f2825a;

  --shadow-card:inset 0 1px 0 rgba(255,255,255,.06),0 18px 44px -18px rgba(0,0,0,.72),0 2px 10px rgba(0,0,0,.35);
  --shadow-card-hover:inset 0 1px 0 rgba(255,255,255,.1),0 24px 54px -18px rgba(0,0,0,.85),0 0 0 1px rgba(242,130,90,.2);
  --shadow-nav:inset 0 1px 0 rgba(255,255,255,.06),0 16px 38px -14px rgba(0,0,0,.75);
  --shadow-sheet:inset 0 1px 0 rgba(255,255,255,.07),0 28px 72px -12px rgba(0,0,0,.82);
}

::selection{background:#ffe28a;color:#1a1a1a}
*{box-sizing:border-box}
html{scrollbar-width:thin;scrollbar-color:rgba(122,102,82,.42) transparent}
:root[data-theme="dark"] html{scrollbar-color:rgba(184,190,201,.28) transparent}
body{
  margin:0;min-height:100dvh;
  background-color:var(--bg);
  background-image:var(--bg-glow),radial-gradient(var(--bg-dot) 1px,transparent 1px),var(--bg-grad);
  background-size:100% 100%,26px 26px,100% 100%;
  background-attachment:fixed;
  color:var(--ink);
  -webkit-font-smoothing:antialiased;
  text-rendering:optimizeLegibility;
}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{
  outline:1.5px solid var(--accent);outline-offset:2px;
}
[hidden]{display:none!important}
h1,h2,h3,p{margin:0}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}

/* Hairline Top Scroll Progress */
.scroll-track{position:fixed;top:0;left:0;right:0;height:2px;pointer-events:none;z-index:60}
#scroll-progress{display:block;height:100%;width:100%;background:var(--accent);opacity:.9;transform:scaleX(0);transform-origin:left}

/* ==========================================================================
   Floating Warm-Paper Capsule Header (Aligned with X:\x & PixPress)
   ========================================================================== */
.mast{
  position:sticky;top:0;z-index:35;
  padding:12px 24px 0;
  pointer-events:none;
}
.mast-inner{
  pointer-events:auto;
  height:54px;max-width:1620px;margin:auto;
  display:grid;grid-template-columns:232px minmax(0,1fr) auto;
  align-items:center;gap:20px;
  padding:0 16px;
  border-radius:999px;
  background:rgba(255,252,246,.84);
  border:1px solid var(--line);
  box-shadow:var(--shadow-nav);
  backdrop-filter:blur(18px);
  -webkit-backdrop-filter:blur(18px);
  transition:border-color .2s ease,background-color .2s ease,box-shadow .2s ease;
}
:root[data-theme="dark"] .mast-inner{
  background:rgba(17,19,25,.84);
}

.brand-wrap{display:flex;align-items:center;gap:8px;min-width:0}
.brand{
  display:inline-flex;align-items:center;gap:10px;
  border:0;background:none;padding:0;min-width:0;text-align:left;
}
.brand-mark{width:30px;height:30px;flex:none;border-radius:999px;display:block;box-shadow:0 3px 10px -4px rgba(176,72,34,.45)}
.brand-text{display:flex;align-items:baseline;gap:4px;letter-spacing:-.02em;line-height:1}
.brand-wuxian{
  font-size:16.5px;font-weight:750;
  background:linear-gradient(125deg,#b64720 0%,#d46537 52%,#e39b42 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
:root[data-theme="dark"] .brand-wuxian{
  background:linear-gradient(125deg,#ff9d78 0%,#f2825a 50%,#f7cb6b 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.brand-icons{font-size:15.5px;font-weight:500;color:var(--ink-2)}
.version-tag{
  margin-left:5px;padding:2px 7px;border-radius:999px;
  background:var(--accent-soft);color:var(--accent);
  font:600 10.5px/1.1 var(--font-mono);letter-spacing:0;
}

/* Search Input — Warm Paper Capsule Field */
.search-shell{max-width:520px;width:100%;min-width:0}
.searchwrap{
  position:relative;display:flex;align-items:center;
  height:36px;width:100%;border-radius:999px;
  background:var(--surface-strong);border:1px solid var(--line);
  transition:border-color .16s ease,background .16s ease,box-shadow .16s ease;
}
.searchwrap:hover{border-color:var(--line-strong)}
.searchwrap:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.search-ico{position:absolute;left:13px;width:15px;height:15px;color:var(--ink-3);pointer-events:none}
.searchwrap:focus-within .search-ico{color:var(--accent)}
.searchwrap input{
  width:100%;height:100%;border:0;background:transparent;outline:0;
  padding:0 54px 0 36px;font-size:13px;color:var(--ink);min-width:0;
}
.searchwrap input::placeholder{color:var(--ink-3)}
.searchwrap input::-webkit-search-cancel-button{display:none}
.search-kbd{
  position:absolute;right:10px;
  padding:2px 6px;border-radius:999px;
  border:1px solid var(--line);background:var(--surface-2);
  color:var(--ink-3);font:500 10.5px/1.2 var(--font-mono);pointer-events:none;
}
.search-clear-btn{
  position:absolute;right:7px;width:24px;height:24px;
  display:grid;place-items:center;border:0;border-radius:999px;
  background:transparent;color:var(--ink-3);
}
.search-clear-btn:hover{background:var(--surface-hover);color:var(--accent)}
.search-clear-btn svg{width:13px;height:13px}

/* Topbar Right Utility Controls */
.mast-actions{display:flex;align-items:center;gap:7px}
.view-switch{
  display:inline-flex;padding:2.5px;border-radius:999px;
  background:var(--surface-2);border:1px solid var(--line);
}
.view-switch button{
  display:inline-flex;align-items:center;gap:5px;
  height:27px;padding:0 11px;border:0;border-radius:999px;
  background:transparent;color:var(--ink-2);font-size:12px;font-weight:550;
  transition:background .14s ease,color .14s ease,box-shadow .14s ease;
}
.view-switch button:hover{color:var(--ink)}
.view-switch button[aria-pressed="true"]{
  background:var(--surface-strong);color:var(--accent);font-weight:650;
  box-shadow:0 1px 3px rgba(68,48,28,.12);
}
.view-switch svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}

.util-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:5px;
  height:32px;min-width:32px;padding:0 10px;border-radius:999px;
  border:1px solid var(--line);background:var(--surface-strong);color:var(--ink-2);
  font-size:12px;font-weight:550;
  transition:background .14s ease,color .14s ease,border-color .14s ease,transform .14s ease;
}
.util-btn:hover{border-color:var(--accent);color:var(--accent);transform:translateY(-1px)}
.util-btn[aria-pressed="true"]{background:var(--accent-soft);border-color:color-mix(in srgb,var(--accent) 42%,transparent);color:var(--accent)}
.util-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fav-count{font:600 11px/1 var(--font-mono);color:var(--accent)}
.fav-count:empty{display:none}
.mobile-nav-btn{display:none}

/* ==========================================================================
   Main Two-Column Warm-Paper Studio Layout
   ========================================================================== */
.shell{
  max-width:1620px;margin:auto;
  display:grid;grid-template-columns:238px minmax(0,1fr);
  align-items:start;gap:22px;
  padding:20px 24px 56px;
}

/* Warm Paper Sidebar Directory */
.aside{
  position:sticky;top:82px;
  max-height:calc(100dvh - 100px);
  overflow:auto;overflow-x:hidden;
  scrollbar-width:thin;scrollbar-gutter:stable;
  padding:12px 10px 20px;min-width:0;
  border-radius:22px;
  background:var(--surface);
  border:1px solid var(--line);
  box-shadow:var(--shadow-card);
  backdrop-filter:blur(14px);
}
.side-primary{display:flex;flex-direction:column;gap:2px;padding-bottom:12px;border-bottom:1px dashed var(--line-strong)}
.side-toolbar{
  display:flex;align-items:center;justify-content:space-between;
  padding:12px 10px 6px;
}
.side-kicker{font:600 10.5px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}
.side-toggle-all{
  border:0;background:transparent;padding:2px 7px;margin-right:-6px;border-radius:999px;
  font-size:11px;color:var(--ink-3);transition:color .14s ease,background .14s ease;
}
.side-toggle-all:hover{color:var(--accent);background:var(--surface-hover)}

.side-section{margin-top:4px}
.side-head{
  display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;
  border:0;background:transparent;border-radius:10px;padding:6px 10px;
  text-align:left;color:var(--ink-2);
  transition:background .14s ease,color .14s ease;
}
.side-head:hover{background:var(--surface-hover);color:var(--ink)}
.side-head-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:620;min-width:0}
.side-head-meta{display:inline-flex;align-items:center;gap:4px;font:500 11px/1 var(--font-mono);color:var(--ink-3)}
.side-head .chevron{width:13px;height:13px;color:var(--ink-3);transition:transform .18s var(--ease)}
.side-head[aria-expanded="false"] .chevron{transform:rotate(-90deg)}
.side-section[data-has-active="true"] .side-head[aria-expanded="false"]{color:var(--accent);font-weight:650}
.side-section[data-has-active="true"] .side-head[aria-expanded="false"] .side-head-title::after{
  content:"";width:5px;height:5px;border-radius:99px;background:var(--accent);
}
.side-section[data-collapsed="true"] .side-list{display:none}
.side-list{display:flex;flex-direction:column;gap:1.5px;margin-top:2px}

.group{
  display:flex;align-items:center;justify-content:space-between;
  width:100%;gap:10px;border:0;background:transparent;border-radius:11px;
  padding:6.5px 10px;min-height:33px;font-size:13px;line-height:1.35;
  color:var(--ink-2);text-align:left;white-space:nowrap;
  transition:background .14s ease,color .14s ease;
}
.side-list .group{padding-left:16px;font-size:12.5px}
.side-primary .group{font-weight:550;color:var(--ink)}
.group-left{display:inline-flex;align-items:center;gap:9px;min-width:0;overflow:hidden}
.group-ico{width:17px;height:17px;flex:none;color:var(--ink-2)}
.group-name{min-width:0;overflow:hidden;text-overflow:ellipsis}
.group b{font:500 11px/1 var(--font-mono);color:var(--ink-3);flex:none}
.group:hover{background:var(--surface-hover);color:var(--ink)}
.group:hover .group-ico,.group:hover b{color:var(--accent)}
.group[aria-pressed="true"]{background:var(--accent-soft);color:var(--accent);font-weight:650}
.group[aria-pressed="true"] .group-ico,.group[aria-pressed="true"] b{color:var(--accent)}

/* ==========================================================================
   Main Content Header & Inline Controls
   ========================================================================== */
.content{min-width:0}

.stage-bar{
  display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;
  margin-bottom:14px;padding:12px 16px;
  border-radius:20px;
  background:var(--surface);border:1px solid var(--line);
  box-shadow:var(--shadow-card);backdrop-filter:blur(14px);
}
.stage-left{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;min-width:0}
.stage-left h2{font-size:19px;font-weight:740;letter-spacing:-.02em;color:var(--ink);line-height:1.2}
.stage-count{
  padding:3px 9px;border-radius:999px;
  background:var(--sage-soft);color:var(--sage);
  font:600 11.5px/1 var(--font-mono);font-variant-numeric:tabular-nums;
}

.stage-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}

.segments{
  display:inline-flex;padding:2.5px;border-radius:999px;
  background:var(--surface-2);border:1px solid var(--line);
}
.segments button{
  border:0;background:transparent;color:var(--ink-2);
  border-radius:999px;padding:4px 11px;font-size:12px;font-weight:520;white-space:nowrap;
  transition:background .14s ease,color .14s ease,box-shadow .14s ease;
}
.segments button:hover{color:var(--ink)}
.segments button[aria-pressed="true"]{
  background:var(--surface-strong);color:var(--accent);font-weight:650;
  box-shadow:0 1px 3px rgba(68,48,28,.12);
}

.toggle-pill{
  display:inline-flex;align-items:center;gap:6px;
  height:30px;padding:0 12px;border-radius:999px;
  border:1px solid var(--line);background:var(--surface-strong);color:var(--ink-2);
  font-size:12px;font-weight:550;
  transition:all .16s ease;
}
.toggle-pill:hover{border-color:var(--accent);color:var(--accent)}
.toggle-pill[aria-pressed="true"]{
  background:var(--accent);border-color:var(--accent);color:#fffdf9;font-weight:620;
  box-shadow:0 2px 0 var(--accent-depth);
}
.toggle-dot{width:6px;height:6px;border-radius:99px;background:var(--accent)}
.toggle-pill[aria-pressed="true"] .toggle-dot{background:#ffe28a}

/* Compact Global Stroke-Width Control */
.stroke-pill{
  display:inline-flex;align-items:center;gap:7px;
  height:30px;padding:0 10px;border-radius:999px;
  border:1px solid var(--line);background:var(--surface-strong);color:var(--ink-2);
  font-size:12px;
}
.stroke-pill-label{font-weight:550;white-space:nowrap}
.stroke-pill input[type="range"]{width:64px}
.stroke-pill output{
  width:34px;flex:none;text-align:right;font:580 11px/1 var(--font-mono);
  color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap;cursor:pointer;
}
.stroke-pill[data-active="true"]{border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.stroke-pill[data-active="true"] output{color:var(--accent);font-weight:680}

.reset-btn{
  height:30px;padding:0 10px;border-radius:999px;border:1px solid var(--line);
  background:var(--surface-strong);color:var(--ink-2);font-size:12px;
}
.reset-btn:hover{border-color:var(--accent);color:var(--accent)}

.pagination{display:inline-flex;align-items:center;gap:4px}
.pg-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:3px;
  height:30px;min-width:30px;padding:0 10px;border-radius:999px;
  border:1px solid var(--line);background:var(--surface-strong);color:var(--ink-2);
  font-size:12px;font-weight:520;white-space:nowrap;
  transition:all .14s ease;
}
.pg-btn:hover:not(:disabled){border-color:var(--accent);color:var(--accent)}
.pg-btn:disabled{opacity:.35;cursor:default}
.pg-btn svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.page-meter{display:grid;justify-items:center;gap:4px;min-width:52px;padding:0 4px}
.page-meter #page{font:550 11.5px/1 var(--font-mono);color:var(--ink-2);font-variant-numeric:tabular-nums}
#page-progress{background:var(--line);width:44px;height:2.5px;border-radius:99px;overflow:hidden}
#page-fill{width:100%;height:100%;display:block;background:var(--accent);transform:scaleX(1);transform-origin:left;transition:transform .22s var(--ease)}
#page-progress[aria-busy="true"] #page-fill{transform:scaleX(0)}

/* ==========================================================================
   Icon Canvas — Warm Paper Optical Lens Wall
   ========================================================================== */
.canvas-frame{
  position:relative;
  border-radius:24px;
  background:var(--surface);
  border:1px solid var(--line);
  box-shadow:var(--shadow-card);
  backdrop-filter:blur(14px);
}

/* Warm Ink Instrument Readout Strip on Hover */
.canvas-hud{
  position:fixed;left:50%;bottom:22px;z-index:30;
  display:inline-flex;align-items:center;gap:10px;
  padding:8px 16px;border-radius:999px;
  background:var(--ink);color:var(--ink-inv);
  border:1px solid var(--line-strong);
  font-size:12px;line-height:1;
  box-shadow:0 14px 32px -10px rgba(36,31,27,.45);
  pointer-events:none;
  opacity:0;transform:translate(-50%,6px);
  transition:opacity .16s ease,transform .18s var(--ease);
}
.canvas-hud.visible{opacity:1;transform:translate(-50%,0)}
.canvas-hud-name{font-weight:640}
.canvas-hud-slug{font:450 11px/1 var(--font-mono);opacity:.72}
.canvas-hud-tag{
  padding:2.5px 7px;border-radius:999px;
  background:var(--accent);color:#fffdf9;font-size:10.5px;font-weight:600;
}

.grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(50px,1fr));
  gap:2px;
  padding:14px;
  align-items:start;
}
.tile{
  position:relative;display:grid;place-items:center;
  min-width:0;height:50px;
  color:var(--ink);
  border-radius:12px;
  transition:color .16s ease,background .14s ease;
}
.tile-open{
  display:grid;place-items:center;
  width:100%;height:100%;padding:0;border:0;border-radius:12px;
  background:none;color:inherit;overflow:visible;
}
.tile-open:focus-visible{outline-offset:-3px}
.glyph-wrap{
  position:relative;
  width:24px;height:24px;
  overflow:visible;pointer-events:none;flex:none;
}
.tile .glyph{
  position:absolute;inset:-32px;margin:auto;
  width:24px;height:24px;
  display:flex;align-items:center;justify-content:center;
  overflow:visible;pointer-events:none;
  transform:translate3d(0,0,0) scale(var(--lens-scale,1));
  transition:transform .24s cubic-bezier(.22,.8,.28,1);
}
.glyph-art{
  display:grid;place-items:center;flex:none;
  width:100%;height:100%;
  transform-origin:center;
  transform:translate(var(--ink-x,0%),var(--ink-y,0%)) scale(var(--ink-fit,1));
}
.tile .glyph svg{display:block;width:100%;height:100%}
:root[data-custom-stroke="true"] .grid .tile[data-icon-style="line"] .glyph svg{stroke-width:var(--global-stroke-width)}
.tile .wxm-motion *,.visual .wxm-motion *,.context-preview .wxm-motion *{animation-iteration-count:1!important}
.tile-label{display:none}
.tile-quick-copy{display:none}

/* Signature Warm Terracotta Lens Magnification */
.tile[data-lens-neighbor="true"]{z-index:2;color:var(--lens-color,var(--accent))}
.tile[data-hover-preview="true"]{z-index:4;color:var(--accent)}
.tile[data-hover-preview="true"] .glyph{width:52px;height:52px;transform:none;transition:none}
.tile[data-hover-preview="true"] .glyph-art{
  width:calc(var(--ink-fit,1) * 100%);
  height:calc(var(--ink-fit,1) * 100%);
  transform:translate(var(--ink-x,0%),var(--ink-y,0%));
}
.tile[data-inspected="true"]>.tile-open{background:var(--accent-soft);color:var(--accent)}

/* Mode B: Labeled Warm Paper Card Grid */
:root[data-view="grid"] .canvas-frame{background:transparent;border:0;box-shadow:none;backdrop-filter:none}
:root[data-view="grid"] .grid{
  grid-template-columns:repeat(auto-fill,minmax(124px,1fr));
  gap:10px;padding:0;
}
:root[data-view="grid"] .tile{
  height:106px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:16px;
  box-shadow:var(--shadow-card);
  backdrop-filter:blur(10px);
  transition:border-color .16s ease,background .16s ease,color .16s ease,transform .2s var(--ease),box-shadow .2s var(--ease);
}
:root[data-view="grid"] .tile:hover{border-color:var(--line-strong);transform:translateY(-2px);box-shadow:var(--shadow-card-hover);z-index:3}
:root[data-view="grid"] .tile[data-inspected="true"]{border-color:var(--accent);background:var(--accent-soft)}
:root[data-view="grid"] .tile[data-inspected="true"]>.tile-open{background:transparent;color:var(--accent)}
:root[data-view="grid"] .tile-open{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
  padding:16px 10px 12px;
}
:root[data-view="grid"] .glyph-wrap{width:26px;height:26px}
:root[data-view="grid"] .tile .glyph{width:26px;height:26px}
:root[data-view="grid"] .tile[data-hover-preview="true"]{color:var(--accent)}
:root[data-view="grid"] .tile[data-hover-preview="true"] .glyph{width:38px;height:38px;transform:none;transition:none}
:root[data-view="grid"] .tile-label{
  display:block;width:100%;font-size:12px;font-weight:500;line-height:1.25;
  color:var(--ink-2);text-align:center;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  transition:color .14s ease;pointer-events:none;
}
:root[data-view="grid"] .tile:hover .tile-label{color:var(--ink)}
:root[data-view="grid"] .tile-quick-copy{
  position:absolute;top:7px;right:7px;z-index:5;
  width:24px;height:24px;padding:0;border-radius:999px;
  border:1px solid var(--line);background:var(--surface-strong);color:var(--ink-2);
  display:grid;place-items:center;
  opacity:0;pointer-events:none;transition:opacity .14s ease,background .14s ease,color .14s ease;
}
:root[data-view="grid"] .tile:hover .tile-quick-copy,
:root[data-view="grid"] .tile:focus-within .tile-quick-copy{opacity:1;pointer-events:auto}
:root[data-view="grid"] .tile-quick-copy:hover{background:var(--accent);border-color:var(--accent);color:#fffdf9}
:root[data-view="grid"] .tile-quick-copy svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

.grid:has(>.empty){padding:0!important}
.skeleton{
  border-radius:8px;
  background:linear-gradient(100deg,var(--surface-2) 18%,var(--surface-hover) 39%,var(--surface-2) 58%);
  background-size:220% 100%;animation:skeleton-flow 1.35s ease-in-out infinite;
}
@keyframes skeleton-flow{to{background-position-x:-220%}}
.loading-card{pointer-events:none}
.tile:not(.loading-card) .skeleton{width:22px;height:22px;border-radius:6px;animation:none;background:var(--surface-2);pointer-events:none}
.empty{
  grid-column:1/-1;
  background:var(--surface);border:1.5px dashed var(--line-strong);
  border-radius:20px;text-align:center;padding:56px 24px;color:var(--ink-2);
}
.empty-title{font-size:15px;font-weight:650;color:var(--ink);margin-bottom:5px}
.empty-sub{font-size:12.5px;color:var(--ink-3)}

.end-bar{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  margin-top:16px;padding:0 4px;
}
.end-meta{font-size:12px;color:var(--ink-3)}
.end-buttons{display:flex;align-items:center;gap:6px}

/* ==========================================================================
   Floating Warm-Paper Inspector Sheet (with Washi Tape & Tactile CTA)
   ========================================================================== */
.inspector-backdrop{
  position:fixed;inset:0;z-index:44;
  background:rgba(20,16,12,.22);
  opacity:0;pointer-events:none;transition:opacity .2s ease;
}
.inspector-backdrop.open{opacity:1;pointer-events:auto}
@media(min-width:1180px){
  .inspector-backdrop{background:transparent}
}

.inspector{
  position:fixed;z-index:45;
  top:78px;right:20px;bottom:20px;
  width:min(402px,calc(100vw - 40px));
  display:flex;flex-direction:column;
  border-radius:24px;
  background:var(--surface-strong);
  border:1px solid var(--line-strong);
  box-shadow:var(--shadow-sheet);
  backdrop-filter:blur(18px);
  overflow:hidden;
  transform:translateX(calc(100% + 28px));
  opacity:0;
  transition:transform .28s var(--ease),opacity .2s ease;
}
.inspector::before{
  content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);
  width:88px;height:4px;border-radius:0 0 6px 6px;
  background:linear-gradient(90deg,rgba(232,189,118,.75),rgba(200,90,50,.85),rgba(232,189,118,.75));
  pointer-events:none;z-index:5;
}
.inspector.open{transform:translateX(0);opacity:1}

.inspector-head{
  flex:none;display:flex;align-items:flex-start;justify-content:space-between;gap:10px;
  padding:18px 16px 14px 20px;
  border-bottom:1px dashed var(--line-strong);
}
.inspect-id{flex:1;min-width:0}
.inspect-meta-row{display:flex;align-items:center;gap:6px;margin-bottom:5px}
.meta-tag{
  display:inline-flex;align-items:center;gap:4px;
  padding:2.5px 8px;border-radius:999px;
  background:var(--surface-2);border:1px solid var(--line);color:var(--ink-2);
  font-size:11px;font-weight:580;
}
.meta-tag.is-motion{background:var(--accent-soft);border-color:color-mix(in srgb,var(--accent) 30%,transparent);color:var(--motion-ink)}
.inspect-id h2{
  font-size:20px;font-weight:750;line-height:1.2;letter-spacing:-.02em;
  color:var(--ink);overflow-wrap:anywhere;
}
.inspect-id h2:focus{outline:none}
.inspect-slug-btn{
  display:inline-flex;align-items:center;gap:5px;
  margin-top:4px;padding:0;border:0;background:transparent;
  color:var(--ink-3);font:11px/1.4 var(--font-mono);max-width:100%;
  transition:color .14s ease;
}
.inspect-slug-btn:hover{color:var(--accent)}
.inspect-slug-btn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.inspect-slug-btn svg{width:11.5px;height:11.5px;flex:none;opacity:.65}

.head-actions{display:flex;align-items:center;gap:3px;flex:none}
.inspect-icon{
  width:30px;height:30px;display:inline-grid;place-items:center;flex:none;
  border:1px solid transparent;border-radius:999px;
  background:transparent;color:var(--ink-2);
  transition:background .14s ease,color .14s ease,border-color .14s ease;
}
.inspect-icon svg,.inspect-primary svg{
  width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;
  stroke-linecap:round;stroke-linejoin:round;
}
.inspect-icon:hover{background:var(--surface-hover);color:var(--accent)}
.inspect-icon:disabled{opacity:.3;cursor:default}
.inspect-icon[aria-pressed="true"]{background:var(--surface-active);color:var(--accent)}
#favorite[aria-pressed="true"] svg{fill:var(--amber);stroke:var(--amber)}

.inspector-scroll{
  flex:1;overflow:auto;overscroll-behavior:contain;
  scrollbar-width:thin;padding:16px 20px 20px;
}

/* Stage Box */
.stage-box{
  position:relative;border-radius:16px;overflow:hidden;
  border:1px solid var(--line-strong);background:var(--bg);
}
.stage-overlay-tools{position:absolute;top:9px;right:9px;z-index:4;display:flex;gap:4px}
.stage-mini-btn{
  height:24px;padding:0 9px;border-radius:999px;
  border:1px solid var(--line-strong);background:var(--surface-strong);color:var(--ink-2);
  font-size:11px;font-weight:560;transition:all .14s ease;
}
.stage-mini-btn:hover{color:var(--accent);border-color:var(--accent)}
.stage-mini-btn[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#fffdf9}

.visual{
  position:relative;height:204px;
  display:grid;place-items:center;isolation:isolate;
  background:#fffdf8;
}
.visual[data-backdrop="light"]{background:#fffdf8}
.visual[data-backdrop="dark"]{background:#12141a}
.visual[data-backdrop="grid"]{
  background:#fffdf8 conic-gradient(rgba(76,59,43,.065) 25%,transparent 0 50%,rgba(76,59,43,.065) 0 75%,transparent 0) 0 0/20px 20px;
}
:root[data-theme="dark"] .visual[data-backdrop="grid"]{
  background:#13161d conic-gradient(rgba(255,255,255,.045) 25%,transparent 0 50%,rgba(255,255,255,.045) 0 75%,transparent 0) 0 0/20px 20px;
}
.visual svg{display:block;max-width:100%;height:auto;position:relative;z-index:2}
.visual.paused-preview .wxm-motion *{animation-play-state:paused!important}

/* Architectural 24x24 Keylines */
.keylines-overlay{
  position:absolute;inset:0;z-index:1;pointer-events:none;
  display:grid;place-items:center;opacity:0;transition:opacity .16s ease;
}
.stage-box[data-keylines="true"] .keylines-overlay{opacity:1}
.keylines-overlay svg{width:136px;height:136px}

/* In-Context UI Real Preview */
.context-preview{
  min-height:204px;padding:16px;
  display:flex;flex-direction:column;justify-content:center;gap:12px;
  background:var(--surface-2);
}
.ctx-row{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
.ctx-btn-primary{
  display:inline-flex;align-items:center;gap:6px;
  padding:7px 14px;border-radius:999px;
  background:var(--ctx-accent,var(--accent));color:#fffdf9;font-size:12px;font-weight:600;
  box-shadow:0 2px 0 var(--accent-depth);
  transition:background .15s ease;
}
.ctx-btn-ghost{
  display:inline-flex;align-items:center;gap:6px;
  padding:7px 13px;border-radius:999px;
  background:var(--surface-strong);border:1px solid var(--line-strong);
  color:var(--ink);font-size:12px;font-weight:550;
}
.ctx-chip{
  display:inline-flex;align-items:center;gap:5px;
  padding:4px 11px;border-radius:999px;
  background:var(--surface-strong);border:1px solid var(--line);color:var(--ink);font-size:11.5px;font-weight:550;
}
.ctx-tabbar{
  display:inline-flex;align-items:center;gap:4px;padding:4px;
  border-radius:999px;background:var(--surface-strong);border:1px solid var(--line);
}
.ctx-tab{
  display:inline-flex;align-items:center;gap:5px;
  padding:5px 11px;border-radius:999px;font-size:11.5px;font-weight:520;color:var(--ink-3);
}
.ctx-tab.active{background:var(--accent-soft);color:var(--accent);font-weight:620}
.ctx-slot{
  display:inline-grid;place-items:center;flex:none;
  width:var(--ctx-size,18px);height:var(--ctx-size,18px);
  color:var(--ctx-ink,inherit);
  transition:width .12s ease,height .12s ease;
}
.ctx-btn-primary .ctx-slot{color:#fffdf9}
.ctx-slot svg{width:100%;height:100%;display:block}

/* Motion Controls */
.motion-card{
  margin-top:10px;padding:10px 12px;border-radius:14px;
  background:var(--surface-2);border:1px solid var(--line);
}
.motion-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.motion-play-btn{
  display:inline-flex;align-items:center;gap:5px;
  height:28px;padding:0 12px;border-radius:999px;border:1px solid var(--accent);
  background:var(--accent);color:#fffdf9;font-size:12px;font-weight:600;
}
.motion-play-btn[aria-pressed="true"]{background:var(--surface-strong);color:var(--accent);border-color:var(--accent)}
.motion-sub-btn{
  height:28px;padding:0 10px;border-radius:999px;
  border:1px solid var(--line-strong);background:var(--surface-strong);color:var(--ink);font-size:12px;
}
.motion-controls select{
  height:28px;max-width:155px;padding:0 8px;border-radius:999px;
  border:1px solid var(--line-strong);background:var(--surface-strong);color:var(--ink);font-size:12px;
}
.motion-description{margin-top:6px;font-size:11.5px;color:var(--ink-2);line-height:1.45}

/* Clean Parameter Rows */
.panel-group{margin-top:14px;border-top:1px solid var(--line)}
.ctrl-row{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:10px 0;border-bottom:1px solid var(--line);
}
.ctrl-label{font-size:12px;font-weight:580;color:var(--ink-2);white-space:nowrap}

.range-wrap{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
input[type="range"].studio-range{
  -webkit-appearance:none;appearance:none;width:100%;height:3px;border-radius:99px;
  background:var(--line-strong);outline:none;cursor:pointer;
}
input[type="range"].studio-range::-webkit-slider-thumb{
  -webkit-appearance:none;appearance:none;width:14px;height:14px;border-radius:99px;
  background:var(--accent);border:2px solid var(--surface-strong);
  box-shadow:0 1px 3px rgba(68,48,28,.3);transition:transform .12s ease;
}
input[type="range"].studio-range::-webkit-slider-thumb:hover{transform:scale(1.15)}
input[type="range"].studio-range::-moz-range-thumb{
  width:14px;height:14px;border-radius:99px;background:var(--accent);border:2px solid var(--surface-strong);
}
.mono-val{width:54px;flex:none;text-align:right;font:560 11.5px/1 var(--font-mono);color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap}

.inspect-segment{
  display:inline-flex;gap:1px;padding:2px;border-radius:999px;
  background:var(--surface-2);border:1px solid var(--line);
}
.inspect-segment button{
  border:0;border-radius:999px;background:transparent;
  padding:3.5px 9px;color:var(--ink-2);font-size:11.5px;font-weight:520;white-space:nowrap;
}
.inspect-segment button:hover{color:var(--ink)}
.inspect-segment button[aria-pressed="true"]{
  background:var(--surface-strong);color:var(--accent);font-weight:640;
  box-shadow:0 1px 2px rgba(68,48,28,.1);
}

.color-palette{display:flex;align-items:center;gap:6px}
.color-dot{
  width:18px;height:18px;padding:0;border-radius:99px;
  border:1px solid var(--line-strong);transition:transform .12s ease;
}
.color-dot:hover{transform:scale(1.14)}
.color-dot[aria-pressed="true"]{box-shadow:0 0 0 2px var(--surface-strong),0 0 0 3.4px var(--accent)}
.color-picker-chip{
  position:relative;display:inline-flex;align-items:center;gap:5px;
  height:24px;padding:0 8px 0 4px;border-radius:99px;
  border:1px solid var(--line);background:var(--surface-2);
  font:500 11px/1 var(--font-mono);color:var(--ink-2);cursor:pointer;
}
.color-picker-swatch{width:14px;height:14px;border-radius:99px;border:1px solid rgba(0,0,0,.12)}
.color-picker-chip input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}

.transform-bar{display:flex;align-items:center;gap:3px}
.inspect-text{
  border:0;border-radius:999px;background:transparent;
  padding:4px 9px;color:var(--ink-2);font-size:12px;font-weight:520;
}
.inspect-text:hover{background:var(--surface-hover);color:var(--accent)}
.inspect-text[aria-pressed="true"]{background:var(--surface-active);color:var(--accent)}

/* Exports Section — Tactile Press Primary Button */
.inspect-exports{margin-top:14px}
.export-tabs-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.inspect-actions{display:flex;gap:8px}
.inspect-primary{
  display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:1;
  height:40px;border:0;border-radius:999px;
  background:var(--accent);color:#fffdf9;
  font-size:12.5px;font-weight:650;
  box-shadow:0 3px 0 var(--accent-depth),0 10px 22px -12px rgba(176,72,34,.65);
  transition:background .16s ease,transform .16s var(--ease),box-shadow .16s var(--ease);
}
.inspect-primary:hover{background:var(--accent-hover);transform:translateY(-1.5px);box-shadow:0 4.5px 0 var(--accent-depth),0 14px 26px -12px rgba(176,72,34,.72)}
.inspect-primary:active{transform:translateY(1.5px);box-shadow:0 1.5px 0 var(--accent-depth)}
.inspect-download{
  width:40px;height:40px;border-radius:999px;
  border:1px solid var(--line-strong);background:var(--surface-strong);color:var(--ink);
  box-shadow:0 3px 0 rgba(76,59,43,.12);
  transition:transform .16s var(--ease),box-shadow .16s var(--ease),border-color .16s ease,color .16s ease;
}
.inspect-download:hover{transform:translateY(-1.5px);border-color:var(--accent);color:var(--accent);box-shadow:0 4.5px 0 rgba(200,90,50,.18)}
.inspect-download:active{transform:translateY(1.5px);box-shadow:0 1.5px 0 rgba(76,59,43,.12)}

.export-sub-row{display:flex;align-items:center;justify-content:space-between;margin-top:8px}

.code-box{
  margin-top:8px;border-radius:14px;overflow:hidden;
  background:var(--surface-2);border:1px solid var(--line);
}
.code-pre{
  margin:0;padding:11px 13px;max-height:140px;overflow:auto;
  font:11px/1.55 var(--font-mono);color:var(--ink);
  white-space:pre-wrap;overflow-wrap:break-word;scrollbar-width:thin;
}
.tok-tag{color:var(--ink);font-weight:600}
.tok-attr{color:var(--ink-2)}
.tok-val{color:var(--motion-ink)}

/* Related Icons */
.inspect-related{margin-top:14px;padding-top:12px;border-top:1px dashed var(--line-strong)}
.inspect-section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
.inspect-section-head h3{font-size:12px;font-weight:650;color:var(--ink-2)}
.inspect-related-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.inspect-related-grid .inspect-icon{
  width:100%;height:38px;border-radius:11px;
  background:var(--surface-2);border:1px solid var(--line);color:var(--ink);
}
.inspect-related-grid .inspect-icon:hover{border-color:var(--accent);background:var(--accent-soft);color:var(--accent)}
.inspect-related-grid .inspect-icon svg{width:20px;height:20px}
.inspect-related-grid p{grid-column:1/-1;color:var(--ink-3);font-size:11.5px;padding:4px 0}

.inspect-footer{
  margin-top:12px;padding-top:10px;border-top:1px solid var(--line);
  display:flex;align-items:center;justify-content:space-between;
  font-size:11px;color:var(--ink-3);
}
.kbd-hint{display:inline-flex;align-items:center;gap:4px}
.kbd-mini{
  padding:1.5px 5.5px;border-radius:5px;background:var(--surface-2);
  border:1px solid var(--line);font:550 10px/1.3 var(--font-mono);color:var(--ink-2);
}

/* Warm Ink Pill Toast */
.toast{
  position:fixed;left:50%;bottom:24px;z-index:80;
  display:inline-flex;align-items:center;gap:7px;
  padding:8px 16px;border-radius:999px;
  background:var(--ink);color:var(--ink-inv);
  border:1px solid var(--line-strong);
  box-shadow:0 14px 34px -10px rgba(36,31,27,.45);
  font-size:12.5px;font-weight:580;
  transform:translate(-50%,12px);opacity:0;pointer-events:none;
  transition:transform .22s var(--ease),opacity .18s ease;
}
.toast.show{transform:translate(-50%,0);opacity:1}
.toast svg{width:14px;height:14px;flex:none;color:var(--amber)}

/* ==========================================================================
   Responsive
   ========================================================================== */
@media(max-width:1040px){
  .mast{padding:10px 16px 0}
  .mast-inner{grid-template-columns:auto minmax(0,1fr) auto;gap:14px;padding:0 14px}
  .shell{grid-template-columns:208px minmax(0,1fr);gap:16px;padding:16px 16px 44px}
}
@media(max-width:760px){
  .mast{padding:8px 12px 0}
  .mast-inner{height:auto;padding:10px 12px;border-radius:20px;grid-template-columns:1fr auto;gap:9px}
  .search-shell{grid-column:1/-1;max-width:none}
  .brand-icons,.version-tag{display:none}
  .mobile-nav-btn{display:inline-flex}
  .shell{display:block;padding:12px 12px 44px}
  .aside{
    position:fixed;inset:0 auto 0 0;z-index:55;
    width:min(280px,84vw);max-height:100dvh;border-radius:0 22px 22px 0;
    padding:16px 12px 24px;background:var(--surface-strong);
    border-right:1px solid var(--line-strong);box-shadow:var(--shadow-sheet);
    transform:translateX(-105%);transition:transform .24s var(--ease);
  }
  .aside.drawer-open{transform:translateX(0)}
  .stage-bar{padding:10px 12px;border-radius:16px}
  .grid{grid-template-columns:repeat(auto-fill,minmax(46px,1fr));padding:8px}
  .tile{height:46px}
  .inspector{top:10px;right:10px;bottom:10px;width:calc(100vw - 20px)}
  .canvas-hud{display:none}
}
@media(prefers-reduced-motion:reduce){
  .skeleton,.tile,.tile .glyph,.inspector,.toast,.side-head .chevron,.canvas-hud{animation:none!important;transition:none!important}
  .tile[data-hover-preview="true"] .glyph,.tile[data-lens-neighbor="true"] .glyph{width:24px!important;height:24px!important;transform:none!important}
  :root[data-view="grid"] .tile[data-hover-preview="true"] .glyph{width:26px!important;height:26px!important;transform:none!important}
}
</style>
</head>
<body>
<div class="scroll-track" aria-hidden="true"><span id="scroll-progress"></span></div>

<header class="mast">
  <div class="mast-inner">
    <div class="brand-wrap">
      <button type="button" class="util-btn mobile-nav-btn" id="mobile-nav-btn" aria-label="展开分类菜单" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/></svg>
      </button>
      <button type="button" class="brand" id="brand-home" title="返回全部图标">
        <svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="wi-warm" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#D66638"/>
              <stop offset="100%" stop-color="#B24520"/>
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="32" fill="url(#wi-warm)"/>
          <path d="M11 23.5L15.6 40.4Q16.2 42.4 17.1 40.4L22.3 26.6Q22.9 24.9 23.6 26.6L28.8 40.4Q29.7 42.4 30.3 40.4L35 23.5" fill="none" stroke="#FFFDF8" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M47.8 23.2v18.2m-4 0h8" fill="none" stroke="#FFE28A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M43.8 23.2h8" fill="none" stroke="#FFE28A" stroke-width="4.5" stroke-linecap="round"/>
        </svg>
        <span class="brand-text">
          <span class="brand-wuxian">wuxian</span>
          <span class="brand-icons">icons</span>
          <span class="version-tag">2.5.6</span>
        </span>
      </button>
    </div>

    <div class="search-shell">
      <label class="searchwrap">
        <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16.2 16.2 4.3 4.3"/></svg>
        <input id="q" type="search" autocomplete="off" placeholder="搜索图标，如 home、文件、定位、动效…" aria-label="搜索图标">
        <kbd class="search-kbd" id="search-kbd" aria-hidden="true">⌘K</kbd>
        <button type="button" class="search-clear-btn" id="search-clear" aria-label="清空搜索" hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </label>
    </div>

    <div class="mast-actions">
      <div class="view-switch" role="group" aria-label="视图模式">
        <button type="button" data-view-mode="lens" aria-pressed="true" title="高密光学画布（鼠标波纹放大）">画布</button>
        <button type="button" data-view-mode="grid" aria-pressed="false" title="带名称网格视图">网格</button>
      </div>
      <button type="button" class="util-btn" id="top-favorites" aria-pressed="false" title="我的收藏">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M10.7 3.7c.54-1.18 2.06-1.18 2.6 0l1.64 3.58c.21.46.64.78 1.14.84l3.92.51c1.26.16 1.76 1.72.84 2.59l-2.87 2.71c-.37.35-.54.86-.44 1.36l.72 3.89c.23 1.24-1.08 2.2-2.2 1.59l-3.45-1.88a1.45 1.45 0 0 0-1.4 0l-3.45 1.88c-1.12.61-2.43-.35-2.2-1.59l.72-3.89c.1-.5-.07-1.01-.44-1.36L3.16 11.22c-.92-.87-.42-2.43.84-2.59l3.92-.51c.5-.06.93-.38 1.14-.84Z"/></svg>
        <span class="fav-count" id="top-fav-count"></span>
      </button>
      <button type="button" class="util-btn" id="theme-toggle" aria-label="切换深浅主题" title="切换深浅主题">
        <svg id="theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" hidden><circle cx="12" cy="12" r="4.2"/><path d="M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M18.4 5.6l-1.3 1.3M6.9 17.1l-1.3 1.3"/></svg>
        <svg id="theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.3a7.6 7.6 0 0 1-9.8-9.8c.26-.62-.35-1.23-.98-1A8.8 8.8 0 1 0 20.5 15.28c.23-.63-.38-1.24-1-.98Z"/></svg>
      </button>
    </div>
  </div>
</header>

<main class="shell">
  <nav class="aside" id="groups" aria-label="图标分类"></nav>

  <section class="content" aria-label="图标画廊">
    <h1 class="sr-only">Wuxian Icons SVG 图标库</h1>

    <div class="stage-bar">
      <div class="stage-left">
        <h2 id="heading">全部图标</h2>
        <span class="stage-count" id="count" role="status">正在准备…</span>
      </div>

      <div class="stage-right">
        <div class="segments" role="group" aria-label="图标风格">
          <button type="button" data-style="all" aria-pressed="true">全部</button>
          <button type="button" data-style="line" aria-pressed="false">线性</button>
          <button type="button" data-style="solid" aria-pressed="false">面性</button>
        </div>
        <button type="button" class="toggle-pill" id="motion-only" aria-pressed="false" title="仅显示包含微动效的图标">
          <span class="toggle-dot" aria-hidden="true"></span>
          <span>动效</span>
        </button>
        <label class="stroke-pill" id="global-stroke-wrap" data-active="false" title="统一调节全库线性图标粗细（点击数值可恢复默认）">
          <span class="stroke-pill-label">粗细</span>
          <input type="range" class="studio-range" id="global-stroke" min="1" max="2.8" step="0.05" value="1.8" aria-label="全局图标粗细">
          <output id="global-stroke-val" for="global-stroke" title="点击恢复默认粗细">默认</output>
        </label>
        <button type="button" class="reset-btn" id="clear" hidden>重置</button>
        <div class="pagination" aria-label="分页">
          <button type="button" class="pg-btn" id="prev" disabled aria-label="上一页"><svg viewBox="0 0 24 24"><path d="M15.45 18.75L9.482 13.343Q8 12 9.482 10.657L15.45 5.25"/></svg></button>
          <div class="page-meter">
            <span id="page">…</span>
            <div id="page-progress" role="progressbar" aria-label="分页进度" aria-valuemin="1" aria-valuemax="1" aria-valuenow="1"><span id="page-fill"></span></div>
          </div>
          <button type="button" class="pg-btn" id="next" disabled aria-label="下一页"><svg viewBox="0 0 24 24"><path d="M8.55 5.25L14.518 10.657Q16 12 14.518 13.343L8.55 18.75"/></svg></button>
        </div>
      </div>
    </div>

    <div class="canvas-frame">
      <div class="grid" id="grid" aria-busy="true">%%SKELETON%%</div>
    </div>

    <div class="end-bar">
      <span class="end-meta" id="end-meta">鼠标滑过画布放大预览与播放动效 · 点击打开详情</span>
      <div class="end-buttons">
        <button type="button" class="pg-btn" id="end-prev" disabled><svg viewBox="0 0 24 24"><path d="M15.45 18.75L9.482 13.343Q8 12 9.482 10.657L15.45 5.25"/></svg>上一页</button>
        <button type="button" class="pg-btn" id="end-next" disabled>下一页<svg viewBox="0 0 24 24"><path d="M8.55 5.25L14.518 10.657Q16 12 14.518 13.343L8.55 18.75"/></svg></button>
      </div>
    </div>
  </section>
</main>

<div class="canvas-hud" id="canvas-hud" aria-hidden="true">
  <span class="canvas-hud-name" id="hud-name"></span>
  <span class="canvas-hud-slug" id="hud-slug"></span>
  <span class="canvas-hud-tag" id="hud-tag" hidden>动效</span>
</div>

<div class="inspector-backdrop" id="inspector-backdrop" aria-hidden="true"></div>
<aside id="detail" class="inspector" aria-labelledby="name" aria-hidden="true">
  <header class="inspector-head">
    <div class="inspect-id">
      <div class="inspect-meta-row">
        <span class="meta-tag" id="detail-style"></span>
        <span class="meta-tag is-motion" id="detail-motion-tag" hidden>含动效</span>
      </div>
      <h2 id="name" tabindex="-1"></h2>
      <button type="button" class="inspect-slug-btn" id="copy-id" title="点击复制 ID">
        <span id="slug"></span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/></svg>
      </button>
    </div>
    <div class="head-actions">
      <button type="button" class="inspect-icon" id="nav-prev-icon" title="上一个 (←)" aria-label="上一个图标"><svg viewBox="0 0 24 24"><path d="M15.45 18.75L9.482 13.343Q8 12 9.482 10.657L15.45 5.25"/></svg></button>
      <button type="button" class="inspect-icon" id="nav-next-icon" title="下一个 (→)" aria-label="下一个图标"><svg viewBox="0 0 24 24"><path d="M8.55 5.25L14.518 10.657Q16 12 14.518 13.343L8.55 18.75"/></svg></button>
      <button type="button" class="inspect-icon" id="favorite" aria-label="收藏图标" aria-pressed="false" title="收藏图标"><svg viewBox="0 0 24 24"><path d="M10.7 3.7c.54-1.18 2.06-1.18 2.6 0l1.64 3.58c.21.46.64.78 1.14.84l3.92.51c1.26.16 1.76 1.72.84 2.59l-2.87 2.71c-.37.35-.54.86-.44 1.36l.72 3.89c.23 1.24-1.08 2.2-2.2 1.59l-3.45-1.88a1.45 1.45 0 0 0-1.4 0l-3.45 1.88c-1.12.61-2.43-.35-2.2-1.59l.72-3.89c.1-.5-.07-1.01-.44-1.36L3.16 11.22c-.92-.87-.42-2.43.84-2.59l3.92-.51c.5-.06.93-.38 1.14-.84Z"/></svg></button>
      <button type="button" class="inspect-icon" id="close-detail" title="关闭 (Esc)" aria-label="关闭详情"><svg viewBox="0 0 24 24"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg></button>
    </div>
  </header>

  <div class="inspector-scroll">
    <div class="stage-box" id="stage-box" data-keylines="false">
      <div class="stage-overlay-tools">
        <button type="button" class="stage-mini-btn" id="toggle-keylines" aria-pressed="false" title="24×24 光学参考线">参考线</button>
      </div>
      <div class="visual" id="visual" data-backdrop="grid" aria-hidden="true"></div>
      <div class="keylines-overlay" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="rgba(120,120,115,0.45)" stroke-width="0.2">
          <rect x="0.5" y="0.5" width="23" height="23" stroke-dasharray="1 1"/>
          <rect x="2" y="2" width="20" height="20" rx="2"/>
          <circle cx="12" cy="12" r="10"/>
          <circle cx="12" cy="12" r="5" stroke-dasharray="0.8 0.8"/>
          <path d="M12 0v24M0 12h24M2 2l20 20M22 2 2 22" stroke-opacity="0.45"/>
        </svg>
      </div>
      <div class="context-preview" id="context-preview" hidden>
        <div class="ctx-row">
          <span class="ctx-btn-primary"><span class="ctx-slot" data-ctx-slot></span><span>主按钮</span></span>
          <span class="ctx-btn-ghost"><span class="ctx-slot" data-ctx-slot></span><span>次按钮</span></span>
        </div>
        <div class="ctx-row">
          <span class="ctx-chip"><span class="ctx-slot" data-ctx-slot></span><span id="ctx-chip-name">图标</span></span>
        </div>
        <div class="ctx-row">
          <div class="ctx-tabbar">
            <span class="ctx-tab active"><span class="ctx-slot" data-ctx-slot></span><span>当前项</span></span>
            <span class="ctx-tab"><span class="ctx-slot" data-ctx-slot style="opacity:.4"></span><span>概览</span></span>
            <span class="ctx-tab"><span class="ctx-slot" data-ctx-slot style="opacity:.4"></span><span>设置</span></span>
          </div>
        </div>
      </div>
    </div>

    <div class="motion-card" id="motion-controls" hidden>
      <div class="motion-controls">
        <button type="button" class="motion-play-btn" id="motion-mode" aria-pressed="false">播放动效</button>
        <select id="motion-choice" aria-label="选择同主题动效" hidden></select>
        <button type="button" class="motion-sub-btn" id="motion-pause" aria-pressed="false" hidden>暂停</button>
      </div>
      <p id="motion-description" class="motion-description" hidden></p>
    </div>

    <div class="panel-group">
      <div class="ctrl-row">
        <span class="ctrl-label">画布</span>
        <div class="inspect-segment" role="group" aria-label="预览模式">
          <button type="button" data-backdrop-choice="grid" aria-pressed="true">透明</button>
          <button type="button" data-backdrop-choice="light" aria-pressed="false">浅色</button>
          <button type="button" data-backdrop-choice="dark" aria-pressed="false">深色</button>
          <button type="button" data-backdrop-choice="context" aria-pressed="false">实景</button>
        </div>
      </div>

      <div class="ctrl-row">
        <span class="ctrl-label">尺寸</span>
        <div class="range-wrap">
          <input type="range" class="studio-range" id="icon-size" min="24" max="176" step="4" value="112" aria-label="图标尺寸">
          <output class="mono-val" id="size-value" for="icon-size">112 px</output>
        </div>
      </div>

      <div class="ctrl-row" id="stroke-row">
        <span class="ctrl-label">粗细</span>
        <div class="range-wrap">
          <input type="range" class="studio-range" id="icon-stroke" min="1" max="2.8" step="0.05" value="1.8" aria-label="图标线条粗细">
          <output class="mono-val" id="stroke-value" for="icon-stroke">默认</output>
        </div>
      </div>

      <div class="ctrl-row">
        <span class="ctrl-label">颜色</span>
        <div class="color-palette" role="group" aria-label="导出颜色">
          <button type="button" class="color-dot" data-preset-color="" aria-pressed="true" title="默认" style="background:linear-gradient(135deg,#241f1b 50%,#f4f5f7 50%)"></button>
          <button type="button" class="color-dot" data-preset-color="#241f1b" aria-pressed="false" title="暖墨" style="background:#241f1b"></button>
          <button type="button" class="color-dot" data-preset-color="#c85a32" aria-pressed="false" title="陶土" style="background:#c85a32"></button>
          <button type="button" class="color-dot" data-preset-color="#58755b" aria-pressed="false" title="鼠尾草" style="background:#58755b"></button>
          <button type="button" class="color-dot" data-preset-color="#e2a43b" aria-pressed="false" title="琥珀" style="background:#e2a43b"></button>
          <label class="color-picker-chip" title="自定义颜色">
            <span class="color-picker-swatch" id="color-chip-swatch" style="background:#241f1b"></span>
            <span id="color-chip-hex">自选</span>
            <input id="icon-color" type="color" value="#241f1b" aria-label="自定义导出颜色">
          </label>
        </div>
      </div>

      <div class="ctrl-row">
        <span class="ctrl-label">变换</span>
        <div class="transform-bar" role="group" aria-label="几何变换">
          <button type="button" class="inspect-icon" id="rotate-icon" title="顺时针旋转 90°" aria-label="顺时针旋转 90°"><svg viewBox="0 0 24 24"><path d="M4.05 11A8 8 0 1 1 4.55 15M4.05 20L4.05 16.02Q4.05 15 5.07 15L9.05 15"/></svg></button>
          <output class="mono-val" id="rotation-value" style="width:34px;text-align:center">0°</output>
          <button type="button" class="inspect-icon" id="flip-x" title="水平翻转" aria-label="水平翻转" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 3l0 18"/><path d="M16 7L16 15.98Q16 17 17.02 17L19.98 17Q21 17 20.544 16.088L16 7"/><path d="M8 7L8 15.98Q8 17 6.98 17L4.02 17Q3 17 3.456 16.088L8 7"/></svg></button>
          <button type="button" class="inspect-icon" id="flip-y" title="垂直翻转" aria-label="垂直翻转" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M3 12l18 0"/><path d="M7 16L15.98 16Q17 16 16.088 16.456L7.912 20.544Q7 21 7 19.98L7 16"/><path d="M7 8L15.98 8Q17 8 16.088 7.544L7.912 3.456Q7 3 7 4.02L7 8"/></svg></button>
          <button type="button" id="reset-appearance" class="inspect-text">还原</button>
        </div>
      </div>
    </div>

    <section class="inspect-exports" aria-label="导出与代码">
      <div class="export-tabs-row">
        <div class="inspect-segment" role="group" aria-label="代码格式">
          <button type="button" data-code-format="svg" aria-pressed="true">SVG</button>
          <button type="button" data-code-format="jsx" aria-pressed="false">JSX</button>
          <button type="button" data-code-format="vue" aria-pressed="false">Vue</button>
          <button type="button" data-code-format="css" aria-pressed="false">DataURL</button>
        </div>
        <div class="inspect-segment" role="group" aria-label="导出版本">
          <button type="button" data-export-mode="raw" aria-pressed="true">原始</button>
          <button type="button" data-export-mode="styled" aria-pressed="false">样式</button>
        </div>
      </div>

      <div class="inspect-actions">
        <button type="button" class="inspect-primary" id="copy">
          <svg viewBox="0 0 24 24"><path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/></svg>
          <span id="copy-label">复制原始 SVG</span>
        </button>
        <button type="button" class="inspect-icon inspect-download" id="download" title="下载 .svg" aria-label="下载 SVG">
          <svg viewBox="0 0 24 24"><path d="M12 4L12 14.7M8.8 11.5L11.279 13.979Q12 14.7 12.721 13.979L15.2 11.5M6.5 9.2A4.9 4.9 0 0 0 7 19L17 19A4.9 4.9 0 0 0 17.5 9.2"/></svg>
        </button>
      </div>

      <div class="export-sub-row">
        <button type="button" id="show-code" class="inspect-text" aria-controls="code-box" aria-expanded="false">查看代码</button>
        <button type="button" class="inspect-text" id="detail-category" hidden></button>
      </div>

      <div class="code-box" id="code-box" hidden>
        <pre class="code-pre"><code id="code-view"></code></pre>
      </div>
    </section>

    <section class="inspect-related" aria-labelledby="related-label">
      <div class="inspect-section-head">
        <h3 id="related-label">相关图标</h3>
        <button type="button" id="show-favorites" class="inspect-text" aria-pressed="false">我的收藏</button>
      </div>
      <div id="related" class="inspect-related-grid"></div>
    </section>

    <footer class="inspect-footer">
      <span>Wuxian Icons · Local Edition</span>
      <span class="kbd-hint"><span class="kbd-mini">←</span><span class="kbd-mini">→</span> 切换 · <span class="kbd-mini">Esc</span> 关闭</span>
    </footer>
  </div>
</aside>

<div class="toast" id="toast" role="status" aria-live="polite">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12L9.279 16.279Q10 17 10.721 16.279L20 7"/></svg>
  <span id="toast-text"></span>
</div>

%%CHUNKS%%
<script>
%%LAYOUT%%
%%RUNTIME%%
</script>
</body>
</html>
