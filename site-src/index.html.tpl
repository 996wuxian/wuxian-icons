<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>wuxian icons · 2.5.6</title>
<link rel="icon" type="image/x-icon" href="%%FAVICON_ICO%%">
<style>
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
:root{color-scheme:light;--ink:#222432;--quiet:#616574;--faint:#797c89;--line:#e8e8ed;--surface:#fff;--bg:#fafafc;--selected:#efedff;--accent:#5040b6;--strong:#362779;font:14px/1.5 Inter,system-ui,"Segoe UI","Microsoft YaHei",sans-serif;color:var(--ink);background:var(--bg)}
*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #7869dc;outline-offset:2px}button[hidden],select[hidden],div[hidden],p[hidden]{display:none!important}h1,h2,h3,p{margin:0}
.mast{height:58px;border-bottom:1px solid var(--line);background:#fff;position:relative;z-index:3}.mast-inner{height:100%;max-width:1580px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 29px}.brand{display:flex;align-items:center;min-width:0}.brand-lockup{display:block;width:auto;height:34px;max-width:100%;object-fit:contain;object-position:left center}.mast-meta{display:flex;align-items:center;gap:8px;color:var(--quiet);font-size:12px;white-space:nowrap}.version{border-radius:5px;background:#f1eff9;color:#4a3b92;font-size:11px;font-weight:700;padding:3px 7px}
.shell{max-width:1580px;display:grid;grid-template-columns:236px minmax(0,1fr);align-items:start;gap:32px;padding:0 30px 36px;margin:auto}
.aside{position:sticky;top:0;max-height:100dvh;overflow:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-gutter:stable;padding:18px 14px 28px 0;min-width:0}
.side-primary{display:flex;flex-direction:column;gap:3px;padding-bottom:13px;border-bottom:1px solid #ebeaf2}
.side-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 10px 4px}
.side-kicker{font-size:11px;font-weight:650;letter-spacing:.04em;color:#808293}
.side-toggle-all{border:0;background:transparent;padding:2px 6px;margin-right:-6px;border-radius:6px;font-size:11px;font-weight:500;color:#7d7f91;transition:background .15s ease,color .15s ease}
.side-toggle-all:hover{background:#f0eff6;color:var(--accent)}
.side-section{margin-top:8px;padding-top:8px;border-top:1px solid #f0eff5}
.side-section:first-of-type{margin-top:2px;padding-top:0;border-top:0}
.side-head{display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;border:0;background:transparent;border-radius:8px;padding:6px 10px;text-align:left;color:#6c6f82;transition:background .15s ease,color .15s ease}
.side-head:hover{background:#f2f1f7;color:#3d3f52}
.side-head-title{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:650;letter-spacing:.02em;min-width:0}
.side-head-meta{display:inline-flex;align-items:center;gap:5px;flex:none;font-size:11px;font-variant-numeric:tabular-nums;color:#9a9cad;font-weight:500}
.side-head svg{width:14px;height:14px;flex:none;color:#9a9cad;transition:transform .18s ease,color .15s ease}
.side-head[aria-expanded="false"] svg{transform:rotate(-90deg)}
.side-head:hover svg{color:#5e6073}
.side-section[data-has-active="true"] .side-head[aria-expanded="false"]{background:#f4f2fc;color:var(--strong)}
.side-section[data-has-active="true"] .side-head[aria-expanded="false"] .side-head-title::after{content:"";width:5px;height:5px;border-radius:99px;background:var(--accent);flex:none}
.side-section[data-collapsed="true"] .side-list{display:none}
.side-list{display:flex;flex-direction:column;gap:2px;margin-top:3px}
.group{display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;border:0;background:transparent;border-radius:9px;padding:7px 10px;min-height:35px;font-size:13px;line-height:1.35;color:#353749;text-align:left;white-space:nowrap;transition:background .14s ease,color .14s ease}
.side-list .group{padding-left:16px}
.side-primary .group{min-height:36px;font-size:13.5px;font-weight:520;color:#27293a}
.group-name{min-width:0;overflow:hidden;text-overflow:ellipsis}
.group b{font-size:11px;font-variant-numeric:tabular-nums;color:#979aa9;font-weight:480;flex:none;transition:color .14s ease}
.group:hover{background:#f1f0f7;color:#1f2130}
.group:hover b{color:#6d7082}
.group[aria-pressed=true]{background:var(--selected);color:var(--strong);font-weight:650}
.group[aria-pressed=true] b{color:#6150b3;font-weight:600}
.aside-note{font-size:10px;letter-spacing:.04em;color:#9b9daa;padding:14px 11px 0;margin-top:14px;border-top:1px solid #f0eff5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.content{min-width:0;padding-top:12px}.toolbar{position:sticky;top:0;z-index:2;background:var(--bg);padding:3px 0 8px}.searchrow{display:flex;gap:8px;align-items:stretch}.searchwrap{position:relative;flex:1;min-width:0}.searchwrap svg{position:absolute;top:12px;left:13px;color:#666985;pointer-events:none}.searchwrap input{padding:9px 12px 9px 40px;height:42px;border:1px solid #dddde6;border-radius:9px;background:#fff;width:100%;min-width:0}.searchwrap input::placeholder{color:#696b7e}.pill,select{border-radius:8px;border:1px solid #e0e0e9;background:#fff;padding:7px 11px;white-space:nowrap}.pill:hover:not(:disabled),select:hover{border-color:#a69ace}.pill:disabled{opacity:.45;cursor:default}.filterrow{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding-top:9px}.segments{display:inline-flex;gap:2px;padding:3px;background:#eeeef3;border-radius:9px}.segments button{border:0;background:transparent;color:#575a69;border-radius:6px;padding:5px 11px;font-size:12px;white-space:nowrap}.segments button[aria-pressed=true]{color:#433591;background:#fff;font-weight:750;box-shadow:0 1px 2px #24193918}.filterrow select{font-size:12px;padding:6px 9px}.summary{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:7px 0 10px}.summ-left{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}.summary h2{font-size:17px;font-weight:730;line-height:1.2;letter-spacing:-.013em}.summary span{font-size:12px;color:var(--quiet)}.pagination{display:flex;flex-wrap:wrap;align-items:center;gap:7px}.pagination .pill,.end-buttons .pill{font-size:11px;padding:5px 8px;min-width:47px}.empty{grid-column:1/-1;border:1px dashed var(--line);background:#fff;border-radius:10px;text-align:center;padding:28px;color:var(--quiet)}.end-buttons{display:flex;justify-content:flex-end;gap:7px;margin-top:10px}
.message{margin-top:6px;min-height:18px;color:var(--quiet);font-size:12px}
.skeleton{border-radius:7px;background:linear-gradient(100deg,#e7e6ef 18%,#f4f3fa 39%,#e7e6ef 58%);background-size:220% 100%;animation:skeleton-flow 1.35s ease-in-out infinite}@keyframes skeleton-flow{to{background-position-x:-220%}}@media(prefers-reduced-motion:reduce){.skeleton{animation:none;background:#ebeaf1}}
@media(max-width:865px){.shell{grid-template-columns:188px minmax(0,1fr);gap:18px;padding:0 16px 24px}.mast-inner{padding:0 16px}.aside{padding-right:8px}}
@media(max-width:660px){.mast{height:49px}.brand-lockup{height:30px}.mast-meta>span:first-child{display:none}.shell{display:block;padding:0 12px 23px}.aside{position:static;display:flex;gap:6px;overflow:auto;scrollbar-gutter:auto;padding:9px 0 6px;margin-top:4px;max-height:none}.side-primary,.side-section,.side-list,.side-section[data-collapsed="true"] .side-list{display:contents}.side-toolbar,.side-head,.aside-note{display:none}.group,.side-list .group,.side-primary .group{flex:none;width:auto;min-height:30px;border:1px solid var(--line);font-size:12px;padding:4px 9px;gap:6px;background:#fff}.group[aria-pressed=true]{border-color:#d4ccf4}.group b{font-size:10px}.toolbar{position:static}.summary h2{font-size:15px}}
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
@media(prefers-reduced-motion:reduce){.action-menu:not([hidden]),.action-menu[data-closing="true"]:not([hidden]){animation:none}.action-button svg,#page-fill,.side-head,.side-head svg,.side-toggle-all,.group,.group b{transition:none}}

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
/* Non-modal icon inspector: the grid remains available beside it. */
.inspector[hidden],.inspector textarea[hidden]{display:none!important}
.shell.inspecting{grid-template-columns:208px minmax(0,1fr) clamp(328px,27vw,405px);column-gap:22px}
.inspector{position:sticky;top:10px;align-self:start;min-width:0;margin-top:12px;max-height:calc(100dvh - 20px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border:1px solid #e7e4ef;border-radius:16px;background:#fff;box-shadow:0 5px 24px #35265408;overflow-anchor:none}
.inspector-head{position:sticky;top:0;z-index:1;display:flex;gap:5px;align-items:flex-start;background:#fff;padding:16px 14px 12px 16px;border-bottom:1px solid #f2f0f6}
.inspect-id{flex:1;min-width:0}.inspect-id h2{font-size:21px;line-height:1.2;letter-spacing:-.035em;overflow-wrap:anywhere;margin:4px 0 2px}.inspect-id h2:focus{outline:none}
.inspect-kicker{font-size:10px;color:#696478;font-weight:650;letter-spacing:.04em;display:flex;align-items:center;gap:7px}
.inspect-kicker .detail-style{margin:0;padding:1px 6px;font-size:10px;letter-spacing:0}
.inspect-slug{font:11px/1.55 ui-monospace,monospace;color:#676278;overflow-wrap:anywhere}
.inspector-body{padding:14px 16px 16px}
.inspect-icon{width:34px;height:34px;display:inline-grid;place-items:center;flex:none;border:0;border-radius:8px;background:transparent;color:#433b59}
.inspect-icon:not(.inspect-related-choice) svg,.inspect-primary svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.inspect-icon:hover,.inspect-icon[aria-pressed=true]{background:#f0ebff;color:#5a40ae}
#favorite[aria-pressed=true] svg{fill:#aa86f6;stroke:#643caf}
.inspector .visual{height:clamp(185px,25vh,245px);margin:0;background:#fff;display:grid;place-items:center;isolation:isolate;border:1px solid #eae6f3;background-clip:padding-box;overflow:hidden}
.inspector .visual[data-backdrop=grid]{background:#fdfcfe conic-gradient(#ece9f2 25%,transparent 0 50%,#ece9f2 0 75%,transparent 0) 0 0/24px 24px}
.inspector .visual[data-backdrop=dark]{background:#252133;border-color:#252133}
.inspector .visual svg{display:block;max-width:100%;height:auto}
.inspect-size{display:grid;grid-template-columns:auto minmax(0,1fr) 54px;align-items:center;gap:12px;margin:14px 0 11px;font-size:12px;font-weight:620}
.inspect-size input{width:100%;min-width:0;accent-color:#684bc5;margin:0}.inspect-size output,.inspect-transform output{font-size:11px;color:#696479;font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.inspect-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.inspect-transform{margin-top:6px}.inspect-spacer{flex:1}
.inspect-segment{display:inline-flex;flex-wrap:wrap;gap:3px;background:#f4f2f8;border-radius:9px;padding:3px}
.inspect-segment button,.inspect-text{border:0;border-radius:7px;background:transparent;padding:5px 9px;color:#575068;font-size:12px;white-space:nowrap}
.inspect-segment button:hover,.inspect-text:hover{background:#eeebf6;color:#493393}.inspect-segment button[aria-pressed=true],.inspect-text[aria-pressed=true]{background:#fff;color:#5033a7;font-weight:680;box-shadow:0 1px 3px #29195515}
.inspect-color{display:inline-flex;align-items:center;gap:5px;padding-left:2px;font-size:11px;color:#625b70;min-height:32px;cursor:pointer}
.inspect-color input{width:22px;height:23px;background:none;padding:1px;border:0;cursor:pointer}
.inspect-related,.inspect-exports{margin-top:12px;border-top:1px solid #eeebf3;padding-top:12px}
.inspect-section-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.inspect-section-head h3{font-size:13px;font-weight:730}.inspect-section-head .inspect-text{padding-inline:6px}
.inspect-related-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
.inspect-related-grid .inspect-icon{height:39px;width:100%;background:#f8f7fb}.inspect-related-grid .inspect-icon:hover{background:#efe7ff}
.inspect-related-grid .inspect-icon svg{width:23px;height:23px}
.inspect-related-grid p{grid-column:1/-1;color:#736e82;font-size:11px;padding:6px 0}
.inspect-actions{display:flex;gap:7px;margin-top:8px}.inspect-primary{display:inline-flex;align-items:center;justify-content:center;gap:8px;flex:1;min-height:39px;border:0;border-radius:9px;background:#2e2549;color:white;font-size:12px;font-weight:700}.inspect-primary:hover{background:#4e3981}
.inspect-download{height:39px;width:42px;border:1px solid #e8e3f0}.inspect-extra{margin-top:5px}.inspect-extra .inspect-text{padding-inline:6px}
.inspector textarea{border:1px solid #e8e3f1;border-radius:8px;width:100%;height:88px;margin-top:6px;padding:7px;resize:vertical;font:11px/1.4 ui-monospace,monospace}
.inspector .message{font-size:11px;color:#5c477e;margin-top:4px}.inspector .message:empty{margin:0;min-height:0}
.inspect-footer{margin-top:10px;border-top:1px solid #eeebf3;padding-top:8px;color:#756f83;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px;font-size:10px}
.tile[data-inspected=true]>.tile-open{background:#f1ebff;color:#6548bd}
@media(max-width:1100px){.shell.inspecting{grid-template-columns:168px minmax(0,1fr) 325px;gap:14px}}
@media(max-width:820px){.shell.inspecting{display:block;max-width:580px}.shell.inspecting>#groups,.shell.inspecting>.content{display:none}.shell.inspecting>.inspector{position:static;max-height:none;overflow:visible;overscroll-behavior:auto;margin-top:10px}.inspect-icon{min-width:36px;min-height:36px}}
</style></head><body><div class="scroll-track" aria-hidden="true"><span id="scroll-progress"></span></div>
<header class="mast"><div class="mast-inner"><div class="brand"><img class="brand-lockup" src="%%BRAND_LOGO%%" alt="wuxian icons"></div><div class="mast-meta"><span>离线 SVG 图标库</span><span class="version">v2.5.6</span></div></div></header>
<main class="shell"><nav class="aside" id="groups" aria-label="图标分类"></nav>
<section class="content" aria-label="图标结果">
<h1 class="sr-only">SVG 图标库</h1>
<div class="toolbar"><div class="searchrow"><label class="searchwrap"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input id="q" type="search" placeholder="搜索图标，如 home、文件、定位" aria-label="搜索图标"></label><div class="action-picker style-picker" id="style-picker"><button type="button" class="action-button" id="style-button" aria-label="样式：全部样式" aria-haspopup="listbox" aria-expanded="false" aria-controls="style-menu"><span id="style-label">全部样式</span><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button><div id="style-menu" class="action-menu" role="listbox" aria-label="图标样式" hidden></div></div><button type="button" class="pill" id="clear">重置</button></div>
<div class="filterrow" id="filterrow" hidden><div class="segments" id="segments" role="group" aria-label="图标类型"><button data-kind="plain" type="button">基础款</button><button data-kind="status" type="button">常用状态</button><button data-kind="all" type="button">全部</button></div><select id="action" aria-label="按状态筛选" hidden></select><div class="action-picker" id="action-picker" hidden><button type="button" class="action-button" id="action-button" aria-haspopup="listbox" aria-expanded="false" aria-controls="action-menu"><span id="action-label">全部状态</span><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button><div id="action-menu" class="action-menu" role="listbox" aria-label="选一个状态" hidden></div></div></div></div>
<div class="summary"><div class="summ-left"><h2 id="heading">全部图标</h2><span id="count" role="status">正在准备图标…</span></div><div class="pagination"><button type="button" class="pill" id="prev" disabled>上一页</button><div class="page-meter"><span id="page">…</span><div id="page-progress" role="progressbar" aria-label="分页进度" aria-valuemin="1" aria-valuemax="1" aria-valuenow="1"><span id="page-fill"></span></div></div><button type="button" class="pill" id="next" disabled>下一页</button></div></div>
<div class="grid" id="grid" aria-busy="true">%%SKELETON%%</div><div class="end-buttons"><button class="pill" id="end-prev" disabled>上一页</button><button class="pill" id="end-next" disabled>下一页</button></div>
</section>
<aside id="detail" class="inspector" aria-labelledby="name" hidden>
 <header class="inspector-head">
  <div class="inspect-id"><p class="inspect-kicker">图标详情 <span class="detail-style" id="detail-style"></span></p><h2 id="name" tabindex="-1"></h2><p id="slug" class="inspect-slug"></p></div>
  <button type="button" class="inspect-icon" id="favorite" aria-label="收藏图标" aria-pressed="false" title="收藏图标"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1L6.2 21l1.1-6.6-4.7-4.6 6.5-.9z"/></svg></button>
  <button type="button" class="inspect-icon" id="close-detail" title="关闭 (Esc)" aria-label="关闭详情"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
 </header>
 <div class="inspector-body">
  <div class="visual" id="visual" data-backdrop="grid" aria-hidden="true"></div>
  <div class="motion-controls" id="motion-controls" hidden><button type="button" class="pill" id="motion-mode" aria-pressed="false">播放动效</button><select id="motion-choice" aria-label="选择同主题动效" hidden></select><button type="button" class="pill" id="motion-pause" aria-pressed="false" hidden>暂停</button></div>
  <p id="motion-description" class="motion-description" hidden></p>
  <label class="inspect-size"><span>尺寸</span><input type="range" id="icon-size" min="24" max="176" step="4" value="112"><output id="size-value" for="icon-size">112 px</output></label>
  <div class="inspect-tools">
   <div class="inspect-segment" role="group" aria-label="预览背景"><button type="button" data-backdrop-choice="light" aria-pressed="false">浅色</button><button type="button" data-backdrop-choice="dark" aria-pressed="false">深色</button><button type="button" data-backdrop-choice="grid" aria-pressed="true">棋盘格</button></div>
   <label class="inspect-color" title="导出颜色"><input id="icon-color" type="color" value="#27223d" aria-label="导出颜色"><span>颜色</span></label>
  </div>
  <div class="inspect-tools inspect-transform" role="group" aria-label="变换图标">
   <button type="button" class="inspect-icon" id="rotate-icon" title="顺时针旋转 90°" aria-label="顺时针旋转 90°"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 8a8 8 0 1 0 0 8m0-13v5h-5"/></svg></button><output id="rotation-value">0°</output>
   <span class="inspect-spacer"></span>
   <button type="button" class="inspect-icon" id="flip-x" title="水平翻转" aria-label="水平翻转" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 3v6m0 3v3M8 6 3 12l5 6Zm8 0 5 6-5 6Z"/></svg></button>
   <button type="button" class="inspect-icon" id="flip-y" title="垂直翻转" aria-label="垂直翻转" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h3m3 0h6m3 0h3M6 8l6-5 6 5Zm0 8 6 5 6-5Z"/></svg></button>
   <button type="button" id="reset-appearance" class="inspect-text">还原</button>
  </div>
  <section class="inspect-related" aria-labelledby="related-label">
   <div class="inspect-section-head"><h3 id="related-label">相关图标</h3><button type="button" id="show-favorites" class="inspect-text" aria-pressed="false">我的收藏</button></div>
   <div id="related" class="inspect-related-grid"></div>
  </section>
  <section class="inspect-exports" aria-label="复制与下载">
   <div class="inspect-segment" role="group" aria-label="导出格式"><button type="button" data-export-mode="raw" aria-pressed="true">原始 SVG</button><button type="button" data-export-mode="styled" aria-pressed="false">样式 SVG</button></div>
   <div class="inspect-actions"><button type="button" class="inspect-primary" id="copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><span id="copy-label">复制原始 SVG</span></button><button type="button" class="inspect-icon inspect-download" id="download" title="下载 SVG" aria-label="下载 SVG"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></button></div>
   <div class="inspect-tools inspect-extra"><button type="button" id="copy-id" class="inspect-text">复制 ID</button><button type="button" id="show-code" class="inspect-text" aria-controls="code" aria-expanded="false">查看源码</button></div>
   <textarea readonly id="code" spellcheck="false" aria-label="SVG 源码或待复制内容" hidden></textarea>
   <p class="message" id="message" role="status"></p>
  </section>
  <footer class="inspect-footer"><span>Wuxian Icons · SVG</span><button type="button" class="inspect-text" id="detail-category" hidden></button></footer>
 </div>
</aside>
</main>
%%CHUNKS%%
<script>
%%LAYOUT%%
%%RUNTIME%%
</script></body></html>
