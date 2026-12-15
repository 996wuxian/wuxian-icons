<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>wuxian icons · 2.5.6</title>
<link rel="icon" type="image/x-icon" href="%%FAVICON_ICO%%">
<style>
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
:root{color-scheme:light;--ink:#222432;--quiet:#616574;--faint:#797c89;--line:#e8e8ed;--surface:#fff;--bg:#fafafc;--selected:#efedff;--accent:#5040b6;--strong:#362779;font:14px/1.5 Inter,system-ui,"Segoe UI","Microsoft YaHei",sans-serif;color:var(--ink);background:var(--bg)}
*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #7869dc;outline-offset:2px}button[hidden],select[hidden],div[hidden],p[hidden]{display:none!important}h1,h2,h3,p{margin:0}
.mast{height:58px;border-bottom:1px solid var(--line);background:#fff;position:relative;z-index:3}.mast-inner{height:100%;max-width:1580px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 29px}.brand{display:flex;align-items:center;min-width:0}.brand-lockup{display:block;width:auto;height:34px;max-width:100%;object-fit:contain;object-position:left center}.mast-meta{display:flex;align-items:center;gap:8px;color:var(--quiet);font-size:12px;white-space:nowrap}.version{border-radius:5px;background:#f1eff9;color:#4a3b92;font-size:11px;font-weight:700;padding:3px 7px}
.shell{max-width:1580px;display:grid;grid-template-columns:216px minmax(0,1fr);align-items:start;gap:30px;padding:0 30px 36px;margin:auto}.aside{position:sticky;top:0;max-height:100dvh;overflow:auto;overflow-x:hidden;scrollbar-width:thin;padding:21px 8px 22px 0;min-width:0}.side-label{font-size:10px;font-weight:750;letter-spacing:.075em;color:#71717f;padding:9px 9px 4px;margin-top:8px;text-transform:uppercase}.side-label:first-child{margin-top:0}.group{display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;border:0;background:transparent;border-radius:8px;padding:6px 9px;min-height:33px;text-align:left;white-space:nowrap}.group span{overflow:hidden;text-overflow:ellipsis}.group small{font-size:10px;color:#696a77;font-weight:450;margin-left:4px}.group b{font-size:10px;font-variant-numeric:tabular-nums;color:#656a78;font-weight:650}.group:hover{background:#f0f0f6}.group[aria-pressed=true]{background:var(--selected);color:var(--strong);font-weight:750}.group[aria-pressed=true] b,.group[aria-pressed=true] small{color:#5948a5}.aside-note{font-size:11px;color:var(--faint);padding:16px 9px 0}
.content{min-width:0;padding-top:12px}.toolbar{position:sticky;top:0;z-index:2;background:var(--bg);padding:3px 0 8px}.searchrow{display:flex;gap:8px;align-items:stretch}.searchwrap{position:relative;flex:1;min-width:0}.searchwrap svg{position:absolute;top:12px;left:13px;color:#666985;pointer-events:none}.searchwrap input{padding:9px 12px 9px 40px;height:42px;border:1px solid #dddde6;border-radius:9px;background:#fff;width:100%;min-width:0}.searchwrap input::placeholder{color:#696b7e}.pill,select{border-radius:8px;border:1px solid #e0e0e9;background:#fff;padding:7px 11px;white-space:nowrap}.pill:hover:not(:disabled),select:hover{border-color:#a69ace}.pill:disabled{opacity:.45;cursor:default}.filterrow{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding-top:9px}.segments{display:inline-flex;gap:2px;padding:3px;background:#eeeef3;border-radius:9px}.segments button{border:0;background:transparent;color:#575a69;border-radius:6px;padding:5px 11px;font-size:12px;white-space:nowrap}.segments button[aria-pressed=true]{color:#433591;background:#fff;font-weight:750;box-shadow:0 1px 2px #24193918}.filterrow select{font-size:12px;padding:6px 9px}.summary{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:7px 0 10px}.summ-left{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}.summary h2{font-size:17px;font-weight:730;line-height:1.2;letter-spacing:-.013em}.summary span{font-size:12px;color:var(--quiet)}.pagination{display:flex;flex-wrap:wrap;align-items:center;gap:7px}.pagination .pill,.end-buttons .pill{font-size:11px;padding:5px 8px;min-width:47px}.empty{grid-column:1/-1;border:1px dashed var(--line);background:#fff;border-radius:10px;text-align:center;padding:28px;color:var(--quiet)}.end-buttons{display:flex;justify-content:flex-end;gap:7px;margin-top:10px}
dialog{width:min(500px,calc(100vw - 26px));border:1px solid #dfdeeb;border-radius:15px;padding:20px;color:var(--ink);box-shadow:0 18px 70px #1f143125}dialog::backdrop{background:#1e193e68}.dtop{display:flex;justify-content:space-between;gap:10px;align-items:start}.dtop h2{font-size:22px;line-height:1.2;overflow-wrap:anywhere}.dtop p{margin-top:4px;font-size:12px;color:var(--quiet);overflow-wrap:anywhere}.visual{height:118px;background:#f5f4fb;border:1px solid #eeebf9;border-radius:10px;margin:13px 0 10px;display:grid;place-items:center;color:#2d264c}.visual svg{width:58px;height:58px}textarea{border:1px solid var(--line);border-radius:8px;width:100%;height:79px;padding:8px;font:12px/1.4 ui-monospace,monospace;color:var(--ink);resize:vertical}.primary{background:#4e3ca7;border-color:#4e3ca7;color:#fff}.actions{display:flex;gap:7px;padding-top:8px}.message{margin-top:6px;min-height:18px;color:var(--quiet);font-size:12px}
.skeleton{border-radius:7px;background:linear-gradient(100deg,#e7e6ef 18%,#f4f3fa 39%,#e7e6ef 58%);background-size:220% 100%;animation:skeleton-flow 1.35s ease-in-out infinite}@keyframes skeleton-flow{to{background-position-x:-220%}}@media(prefers-reduced-motion:reduce){.skeleton{animation:none;background:#ebeaf1}}
@media(max-width:865px){.shell{grid-template-columns:169px minmax(0,1fr);gap:15px;padding:0 16px 24px}.mast-inner{padding:0 16px}.aside{padding-right:4px}.group small{display:none}}
@media(max-width:660px){.mast{height:49px}.brand-lockup{height:30px}.mast-meta>span:first-child{display:none}.shell{display:block;padding:0 12px 23px}.aside{position:static;display:flex;gap:5px;overflow:auto;padding:9px 0 4px;margin-top:4px;max-height:none}.side-label,.aside-note{display:none}.group{flex:none;width:auto;border:1px solid var(--line);font-size:12px;padding:4px 7px;background:#fff}.group b{font-size:9px}.toolbar{position:static}.summary h2{font-size:15px}}
.style-picker{min-width:108px}.style-picker .action-button{min-width:108px;height:41px}.style-picker .action-menu{left:auto;right:0;min-width:108px}.style-picker .action-button:focus-visible #style-label{text-decoration:underline;text-underline-offset:3px}.motion-description{margin-top:7px;color:var(--quiet);font-size:12px}
/* Keep the search and filter controls neutral. */

.searchwrap{border:1px solid #e5e4eb;border-radius:9px;background:#fff}.searchwrap:focus-within{border-color:#e5e4eb;background:#fff;box-shadow:none}
.searchwrap #q,.searchwrap #q:focus,.searchwrap #q:focus-visible,.searchwrap #q:active{background:transparent;border:0;outline:0;box-shadow:none;color:var(--ink)}
.searchwrap #q{height:39px}.searchwrap svg{top:10px}
.action-picker{position:relative;min-width:154px}
.action-button,.action-button:hover,.action-button:focus,.action-button:focus-visible,.action-button:active,.action-button[aria-expanded="true"]{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:113px;padding:6px 10px;border:0;border-radius:7px;background:#efeff3;color:#4e5060;box-shadow:none;outline:none;font-size:12px;white-space:nowrap}
.action-button:focus-visible #action-label{text-decoration:underline;text-underline-offset:3px}
.action-button[aria-expanded="true"] svg{transform:rotate(180deg)}
.action-menu{position:absolute;z-index:5;top:calc(100% + 6px);left:0;min-width:154px;max-width:100%;max-height:min(275px,46vh);overflow:auto;padding:4px;background:#fff;border:1px solid #e7e6ec;border-radius:9px;box-shadow:0 7px 20px #241d3b15}
.action-option,.action-option[aria-selected="true"],.action-option:focus,.action-option:focus-visible,.action-option:hover{display:flex;align-items:center;gap:7px;min-height:31px;width:100%;text-align:left;padding:5px 7px;border:0;border-radius:5px;background:transparent;outline:none;box-shadow:none;color:#4e5060;white-space:nowrap;font-size:12px}
.action-option{padding-inline:10px}.action-option:hover,.action-option:focus-visible{background:#f1eff6;color:#373245}.action-option[aria-selected="true"]{background:#ece7fa;color:#4a3698;font-weight:650}.action-option[aria-selected="true"]:hover,.action-option[aria-selected="true"]:focus-visible{background:#e4ddf6;color:#432e8a}

@media(max-width:660px){.action-picker{margin-left:0}.segments button{padding-left:8px;padding-right:8px}}
@media(max-width:490px){.searchrow{flex-wrap:wrap}.searchwrap{flex:1 0 100%}.style-picker .action-menu{right:auto;left:0}.searchrow .pill{min-height:36px}.style-picker .action-button{height:36px;min-width:104px}}

/* Menu follows its own trigger. Hover and selected styling remain fill-only. */
.action-picker,.style-picker{position:relative;align-self:flex-start}
.action-picker .action-button,.style-picker .action-button{width:100%}
.action-picker .action-menu,.style-picker .action-menu{left:0;right:0;top:calc(100% + 5px);width:100%;min-width:0;max-width:100%;transform-origin:top center}
.action-menu:not([hidden]){animation:wuxian-menu-in .17s cubic-bezier(.21,.7,.25,1) both}
.action-menu[data-closing="true"]:not([hidden]){animation:wuxian-menu-out .12s ease-in both;pointer-events:none}
.action-button svg{transition:transform .17s ease}
.action-option>span{overflow:hidden;text-overflow:ellipsis}
@keyframes wuxian-menu-in{from{opacity:0;transform:translateY(-4px) scaleY(.985)}to{opacity:1;transform:translateY(0) scaleY(1)}}
@keyframes wuxian-menu-out{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-3px)}}
html,.aside,.action-menu{scrollbar-width:thin;scrollbar-color:#c9c4d4 #f6f5fa}
.page-meter{min-width:65px;display:grid;justify-items:center;gap:4px;padding:3px 7px}
.page-meter #page{font-size:11px;font-variant-numeric:tabular-nums}
#page-progress{background:#eae6f3;width:58px;height:3px;border-radius:9px;overflow:hidden}
#page-fill{width:100%;height:100%;display:block;background:#826ad7;transform:scaleX(1);transform-origin:left;transition:transform .22s ease}
#page-progress[aria-busy="true"] #page-fill{transform:scaleX(0)}
.scroll-track{position:fixed;top:0;left:0;right:0;height:2px;pointer-events:none;z-index:15}
#scroll-progress{display:block;height:100%;width:100%;background:#937ce1;opacity:.75;transform:scaleX(0);transform-origin:left}
@media(prefers-reduced-motion:reduce){.action-menu:not([hidden]),.action-menu[data-closing="true"]:not([hidden]){animation:none}.action-button svg,#page-fill{transition:none}}

/* A dense icon canvas. Its hit targets stay still while the glyph scales. */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:2px;padding:8px;border:1px solid #ebe8f1;border-radius:16px;background:#fff;align-items:start}
.tile{position:relative;display:grid;place-items:center;min-width:0;height:44px;color:#353147;border-radius:9px;transition:color .17s ease}
.tile-open{display:grid;place-items:center;width:100%;height:100%;padding:0;border:0;border-radius:10px;background:none;color:inherit}
.tile-open:focus-visible{outline-offset:-3px}
.tile .glyph{width:25px;height:25px;display:grid;place-items:center;pointer-events:none;transform-origin:50% 50%;transform:scale(var(--lens-scale,1));transition:transform .21s cubic-bezier(.2,.72,.25,1);isolation:isolate}
.glyph-art{display:grid;place-items:center;width:100%;height:100%;transform-origin:center;transform:translate(var(--ink-x,0%),var(--ink-y,0%)) scale(var(--ink-fit,1))}
.tile .glyph svg{display:block;width:100%;height:100%}
.tile:not(.loading-card) .skeleton{width:24px;height:24px;background:#efedf4;animation:none;pointer-events:none}
.loading-card{pointer-events:none}
.loading-card .glyph{width:23px;height:23px}
.tile[data-lens-neighbor="true"]{z-index:1;color:var(--lens-color,#6a4fbc)}
.tile[data-hover-preview="true"]{z-index:2;color:#8050e8}
.tile[data-hover-preview="true"] .glyph{transform:scale(2.22);filter:drop-shadow(0 2px 4px #8050e82b)}
.grid:has(>.empty){padding:0;border:0;background:transparent}
.detail-style{display:inline-block;margin-top:8px;padding:2px 8px;border-radius:20px;background:#efebf9;color:#574289;font-size:11px;font-weight:650}

@media(max-width:660px){.grid{grid-template-columns:repeat(auto-fill,minmax(43px,1fr));gap:2px;padding:4px}.tile{height:44px}.tile .glyph{width:24px;height:24px}}

@media(prefers-reduced-motion:reduce){.tile{transition:none}.tile .glyph{transition:none;transform:none}.tile[data-hover-preview="true"] .glyph{transform:none;filter:none}}
.motion-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0 0}
.motion-controls select{max-width:180px;min-height:31px;border:1px solid var(--line,#e6e0ef);border-radius:9px;background:#fff;color:inherit;padding:3px 8px}
.motion-controls .pill[aria-pressed="true"]{background:#eee9fb;color:#543f90}
.visual.paused-preview .wxm-motion *{animation-play-state:paused!important}
</style></head><body><div class="scroll-track" aria-hidden="true"><span id="scroll-progress"></span></div>
<header class="mast"><div class="mast-inner"><div class="brand"><img class="brand-lockup" src="%%BRAND_LOGO%%" alt="wuxian icons"></div><div class="mast-meta"><span>离线 SVG 图标库</span><span class="version">v2.5.6</span></div></div></header>
<main class="shell"><nav class="aside" id="groups" aria-label="图标分类"></nav>
<section class="content" aria-label="图标结果">
<h1 class="sr-only">SVG 图标库</h1>
<div class="toolbar"><div class="searchrow"><label class="searchwrap"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input id="q" type="search" placeholder="搜索图标，如 home、文件、定位" aria-label="搜索图标"></label><div class="action-picker style-picker" id="style-picker"><button type="button" class="action-button" id="style-button" aria-label="样式：全部样式" aria-haspopup="listbox" aria-expanded="false" aria-controls="style-menu"><span id="style-label">全部样式</span><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button><div id="style-menu" class="action-menu" role="listbox" aria-label="图标样式" hidden></div></div><button type="button" class="pill" id="clear">重置</button></div>
<div class="filterrow" id="filterrow" hidden><div class="segments" id="segments" role="group" aria-label="图标类型"><button data-kind="plain" type="button">基础款</button><button data-kind="status" type="button">常用状态</button><button data-kind="all" type="button">全部</button></div><select id="action" aria-label="按状态筛选" hidden></select><div class="action-picker" id="action-picker" hidden><button type="button" class="action-button" id="action-button" aria-haspopup="listbox" aria-expanded="false" aria-controls="action-menu"><span id="action-label">全部状态</span><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button><div id="action-menu" class="action-menu" role="listbox" aria-label="选一个状态" hidden></div></div></div></div>
<div class="summary"><div class="summ-left"><h2 id="heading">全部图标</h2><span id="count" role="status">正在准备图标…</span></div><div class="pagination"><button type="button" class="pill" id="prev" disabled>上一页</button><div class="page-meter"><span id="page">…</span><div id="page-progress" role="progressbar" aria-label="分页进度" aria-valuemin="1" aria-valuemax="1" aria-valuenow="1"><span id="page-fill"></span></div></div><button type="button" class="pill" id="next" disabled>下一页</button></div></div>
<div class="grid" id="grid" aria-busy="true">%%SKELETON%%</div><div class="end-buttons"><button class="pill" id="end-prev" disabled>上一页</button><button class="pill" id="end-next" disabled>下一页</button></div>
</section></main>
<dialog id="detail" aria-labelledby="name"><div class="dtop"><div><h2 id="name"></h2><p id="slug"></p><span class="detail-style" id="detail-style"></span></div><form method="dialog"><button class="pill">关闭</button></form></div><p id="motion-description" class="motion-description" hidden></p><div class="motion-controls" id="motion-controls" hidden><button type="button" class="pill" id="motion-mode" aria-pressed="false">播放动效</button><select id="motion-choice" hidden></select><button type="button" class="pill" id="motion-pause" aria-pressed="false" hidden>暂停</button></div><div class="visual" id="visual" aria-hidden="true"></div><textarea readonly id="code" spellcheck="false" aria-label="SVG 源码"></textarea><div class="actions"><button class="pill primary" id="copy">复制 SVG</button><button class="pill" id="download">下载 SVG</button></div><p class="message" id="message" role="status"></p></dialog>
%%CHUNKS%%
<script>
%%LAYOUT%%
%%RUNTIME%%
</script></body></html>
