// Original 24-unit line drawings. Each variation changes the content of its parent silhouette.
const p = d => '<path d="'+d+'"/>'
const c = (x,y,r) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'
const r = (x,y,w,h,a=2) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+a+'"/>'
const group = (frame, rows) => rows.map(([slug,zh,d,extra=''])=>[slug,zh,frame+(d?p(d):'')+extra])
const board = r(2.5,3.5,19,13,1.8)+p('M12 16.5V20m-5 1 5-1 5 1')
const workbook = r(4.5,2.5,16,19)+p('M3 6h3m-3 4h3m-3 4h3m-3 4h3')
const quiz = p('M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3')+r(9,2,6,4,1.6)
const query = r(1.75,6.25,20.5,11.5,5.75)+c(7.5,11.45,2.55)+p('m9.4 13.35 1.5 1.5')
const scan = p('M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3')
const results = c(6.7,6.8,3.45)+p('m9.3 9.4 2.2 2.2M14 5h7m-7 4h4')
const vault = r(3,3.5,18,17,2.7)+p('M2 8h2m-2 8h2m13.8-6v4')
const gate = p('M3.5 20V6L12 2l8.5 4v14M2 21h20')
const pass = r(2,4,20,16,2.7)+p('M2 9h20M6 6.5h.1m3 0h.1')
const mode = r(3,2.5,18,19,3.3)+p('M6.5 16.8h5.8m4.7 0h.5')+c(14.6,16.8,2.2)
const rotary = p('M4.1 17.5a9.6 9.6 0 1 1 15.8 0M5.1 9l1.5.6M12 4.8v1.7M18.9 9l-1.5.6')
const toggles = r(2.5,3.5,19,7,3.5)+r(2.5,13.5,19,7,3.5)
const storefront=p('M4 10v11h16V10M2 8l2.5-5h15L22 8a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM7 8l1-5m4 5V3m5 5-1-5')
const voucher=p('M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6Z')
const parcel=p('M3 7.5h18v13H3ZM3 7.5 6 3h12l3 4.5M12 3v4.5')
const pitch=r(2,5,20,14,1.2)
const trophy=p('M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5.3 7M18 5h4q0 7-5.3 7M12 15v4m-4 2h8m-6-2h4')
const stopwatch=c(12,13,8.5)+p('M10 1.8h4m-2 0v2.7m6.2 2.6 1.6-1.7')
const dates=r(2.5,4,19,17,2.5)+p('M2.5 9h19M7 2v4m10-4v4')
const windowFrame=r(2,4,20,16)+p('M2 8h20M5.5 6h.1m3 0h.1')
const contact=r(2,4.5,20,15,2.7)+c(8,9.5,2.1)+p('M4.8 15.6c0-3.3 6.4-3.3 6.4 0')
const clipFrame=r(2,4,20,16)+p('M6 4v16m12-16v16M2 9h4m12 0h4M2 15h4m12 0h4')
const slate=p('M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 9l-.6-4L20 2l.6 4Zm4-4.5 2 3.5m4-4.5L15 7')
const cloud=p('M6 14a4 4 0 0 1-.4-8A6.4 6.4 0 0 1 18 7a3.5 3.5 0 0 1 .3 7Z')
export const qaIdeas = {
 school:[
  ...group(board,[
   ['lesson-geometry','几何课','M6.4 13 11 6.9l4.2 6.1zM11 9.6V13'],
   ['lesson-arithmetic','口算课','M6 10h4m-2-2v4m5-3.5h4.5M13 11.5h4.5'],
   ['lesson-trends','数据分析课','M6.5 13V7m0 6h11m-8.5-3 2.7-2.3 2.5 1.7 3.2-3'],
   ['lesson-reading','阅读课','M6.8 7.6c2-.6 3.6-.4 5.2.9 1.6-1.3 3.2-1.5 5.2-.9V13q-2.6-.9-5.2.9-2.6-1.8-5.2-.9zm5.2.9v5']
  ]),
  ...group(workbook,[
   ['exercise-handwriting','习字练习','M9.5 15.5 13 7.7l3.5 7.8M11 13h4M9 18h8'],
   ['exercise-music','乐理练习','M12.2 15V9l4.8-1.6v6',c(10.9,15.5,1.45)+c(15.7,13.9,1.45)],
   ['exercise-vocabulary','生词本','M9.5 7.5h7m-7 4h4m-4 4h7'],
   ['exercise-code','编程练习','M11 9.5 8.5 12l2.5 2.5m4-5 2.5 2.5-2.5 2.5']
  ]),
  ...group(quiz,[
   ['exam-choices','选择题','M12 10.5h4m-4 5.5h4',c(8.4,10.5,1.13)+c(8.4,16,1.13)],
   ['exam-written','简答题','M8 10h8m-8 3.5h8m-8 3.5h4'],
   ['exam-passed','考试通过','m7.5 13 3.1 3.1 5.9-6.4'],
   ['exam-scoring','评分表','M8 12h8m-8 5h8m-5-8v8']
  ])
 ],
 search:[
  ...group(query,[
   ['query-caret','输入关键词','M14 9.5h4m-2 0v5m-2 0h4'],
   ['query-clear','清除查询','m14.3 10.3 3.4 3.4m0-3.4-3.4 3.4'],
   ['query-voice','语音查找','M13.5 11.3v1.4m2.5-3.5v5.6m2.5-4.5v3.4'],
   ['query-submit','提交查询','M13.5 12h5m-2.3-2.3 2.3 2.3-2.3 2.3']
  ]),
  ...group(scan,[
   ['scan-product-code','扫条码查商品','M6.4 8v8m3.1-8v8m4-8v8m3.8-8v8'],
   ['scan-selection','框选搜索','M14 15l3.5 3.5',c(11,11.5,4.3)],
   ['scan-paragraph','截图搜文字','M6.5 8.5h11m-11 3.5h11m-11 3.5h6'],
   ['scan-scenery','识别场景','m6 16 4-5 2.8 3 2-2 3.2 4Z',c(14.8,7.9,1.1)]
  ]),
  ...group(results,[
   ['matches-list','结果列表','M3 15h.1m3.5 0h14.2M3 20h.1m3.5 0H17'],
   ['matches-images','图片结果','',r(3,14.5,7.5,6,1)+r(13.5,14.5,7.5,6,1)],
   ['matches-ranked','按相关度排序','M3 15h10m-10 4h6m9-5v7m-2.5-2.5L18 21l2.5-2.5'],
   ['matches-suggest','相关搜索建议','M3 16h13v-2.4l5 4-5 4V19H3']
  ])
 ],
 security:[
  ...group(vault,[
   ['safe-tumbler','保险柜转盘','M10.7 8.6v2.1m-3.2 3.9 1.8-1m4.6 1-1.8-1',c(10.7,12.1,4.15)],
   ['safe-access','保险柜授权','m7.2 12 2.6 2.6 4.7-5'],
   ['safe-keyhole','保险柜锁孔','M11 12v3.6',c(11,10,2.1)],
   ['safe-bars','多重锁栓','M7.4 9v6m3.2-6v6m3.2-6v6']
  ]),
  ...group(gate,[
   ['entry-checkpoint','入口核验','m8 12.6 2.7 2.7 5.3-5.5'],
   ['entry-locked','门禁锁定','M9.6 12V10a2.4 2.4 0 1 1 4.8 0v2',r(8,12,8,5.8,1.1)],
   ['entry-staff','员工通道','M8 17q0-3 4-3t4 3',c(12,9.5,2.1)],
   ['entry-turnstile','人行闸机','M7.2 21V10h2.3v11m0-8h7m-2 8v-4.8h2.3V21']
  ]),
  ...group(pass,[
   ['credential-masked','隐藏密码','M6 14.5h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1'],
   ['credential-token','密钥登录','M11 14.5h6m-1.5 0v2',c(8.6,14.5,2.35)],
   ['credential-expired','凭证失效','m10 12.4 4 4m0-4-4 4'],
   ['credential-prompt','验证码输入','M6 16h3m2 0h3m3-4v4']
  ])
 ],
 settings:[
  ...group(mode,[
   ['pref-display','显示偏好','M8 12h8M12 10v2',r(7.5,5.5,9,4.6,1)],
   ['pref-volume','音量设置','M7 8h2l3-2.4v6.8l-3-2.4H7zm8-1q2 2 0 4'],
   ['pref-brightness','亮度设置','M12 4.8v.6m0 7v.6M8 9h-.6m9.2 0H16',c(12,9,1.75)],
   ['pref-network','网络偏好','M7 7.8q5-4 10 0M9.4 10.2q2.6-2 5.2 0M12 12.4h.1']
  ]),
  ...group(rotary,[
   ['dial-low','低档位','M10.3 14 7.7 12M8.5 20.5h2.5',c(12,15,1.85)],
   ['dial-balanced','中档位','M12 13V9.3M8.5 20.5h7',c(12,15,1.85)],
   ['dial-high','高档位','m13.5 13.8 3-2.6M6.5 20.5h11',c(12,15,1.85)],
   ['dial-calibrate','校准旋钮','M7.5 14H9m6 0h1.5M12 9.5V11m0 6v1.5',c(12,14,3)]
  ]),
  ...group(toggles,[
   ['switch-exclusive','互斥开关','',c(6.5,7,1.25)+c(17.5,17,1.25)],
   ['switch-enabled','全部开启','m6 6.9 1.2 1.2 2.3-2.4m-3.5 11.2 1.2 1.2 2.3-2.4',c(17.5,7,1.2)+c(17.5,17,1.2)],
   ['switch-disabled','全部关闭','M14.5 7H18m-3.5 10H18',c(6.5,7,1.2)+c(6.5,17,1.2)],
   ['switch-priority-lanes','优先启用','m6.3 8 1.8-1.9L10 8M14 17h4',c(17.5,7,1.25)+c(6.5,17,1.25)]
  ])
 ],
 shopping:[
  ...group(storefront,[
   ['store-pickup','门店自提','M12 13v5m-2-2 2 2 2-2'],
   ['store-open','门店营业','M9 21v-7h6v7'],
   ['store-closed','门店打烊','M7.5 14H17m-9.5 3H17'],
   ['store-display','橱窗展示','M10 14v3.4h4V14M8 17.4h8']
  ]),
  ...group(voucher,[
   ['voucher-percent','折扣券','m9 15 6-6',c(9,9,1)+c(15,15,1)],
   ['voucher-cut','满减券','M8 12h8'],
   ['voucher-claimed','已领优惠券','m8 12 2.7 2.8 5.5-5.6'],
   ['voucher-expiry','限时优惠券','M12 10v2l1.8 1.1',c(12,12,4)]
  ]),
  ...group(parcel,[
   ['box-fragile','易碎品','M9 10h6a3 3 0 0 1-6 0Zm3 3v4m-2 0h4'],
   ['box-upright','保持向上','M9 17v-6m-2 2 2-2 2 2m4 4v-6m-2 2 2-2 2 2'],
   ['box-return','包裹退回','M7.5 12h6a2.8 2.8 0 0 1 0 5H11m-1.5-7-2 2 2 2'],
   ['box-sealed','封箱','M10 7.5V13l2-1.5 2 1.5V7.5']
  ])
 ],
 sports:[
  ...group(pitch,[
   ['court-football','足球场地','M12 5v4.2m0 5.6V19M2 9h3v6H2m20-6h-3v6h3',c(12,12,2.8)],
   ['court-tennis','网球场地','M12 5v14M2 8h20M2 16h20M7 8v8m10-8v8M7 12h10'],
   ['court-basketball','篮球场地','M12 5v14M2 8a4 4 0 1 1 0 8m20-8a4 4 0 1 0 0 8'],
   ['court-volleyball','排球场地','M8 5v14m8-14v14M12 5v2m0 4v2m0 4v2']
  ]),
  ...group(trophy,[
   ['cup-winner','冠军奖杯','M11 8l1.4-1v4.5'],
   ['cup-best','最佳表现','m12 6-.9 1.9-2.1.3 1.5 1.5-.3 2.1 1.8-1 1.8 1-.3-2.1L15 8.2l-2.1-.3Z'],
   ['cup-team','团体赛奖杯','M9.5 9v2m2.5-5v5m2.5-3v3'],
   ['cup-qualified','晋级奖杯','m9.5 8.8 1.8 1.8 3.4-3.4']
  ]),
  ...group('',[
   ['track-lanes','田径跑道','M9 4h6a8 8 0 1 1 0 16H9A8 8 0 0 1 9 4Zm0 3.5h6a4.5 4.5 0 1 1 0 9H9a4.5 4.5 0 1 1 0-9ZM12 4v3.5M12 16.5V20'],
   ['court-whistle','裁判哨','M3 12a6 6 0 1 0 12 0l6-2V6h-8l-1.3 2-2.2-2H9a6 6 0 0 0-6 6Z',c(9,12,2.1)],
   ['basket-hoop','篮球篮筐','M3 3h18v9h-3m-12 0H3ZM5.5 10h13m-12 0 2.2 10h6.6l2.2-10M8 15h8m-6-5 2 5 2-5'],
   ['fitness-rope','跳绳训练','M6 10v4a6 6 0 0 0 12 0v-4',r(4.5,3,3,7,1.3)+r(16.5,3,3,7,1.3)]
  ])
 ],
 'text-formatting':[
  ...group('',[
   ['paragraph-ragged-left','左对齐段落','M3 5h18M3 10h12M3 15h16M3 20h8'],
   ['paragraph-ragged-right','右对齐段落','M3 5h18M9 10h12M5 15h16M13 20h8'],
   ['paragraph-center','段落居中','M3 5h18M6 10h12M4 15h16M8 20h8'],
   ['paragraph-first-indent','首行缩进','M9 5h12M3 10h18M3 15h18M3 20h10M2 5h4L4 3m2 2L4 7']
  ]),
  ...group(p('M3 17h18'),[
   ['type-baseline','基线对齐','M4.5 14 8.5 4l4 10m-6.5-3h5M15 14l2-5 2 5'],
   ['type-descender','下伸字母','M15 11v7q0 3-3 3h-2',c(11.5,10,3.5)],
   ['type-superscript','上标指数','m4.5 6.5 8 7.5m0-7.5-8 7.5M15 5q2-3 4-.9 1 1.3-1 3L15 10h5'],
   ['type-caption','图注样式','M6 13V5h12v8Zm1.5-.5 3-3.5 2.4 2.3 1.7-1.3 2.7 2.5M7 20.5h10']
  ]),
  ...group('',[
   ['text-wrap-left','图片左绕排','M3 4h18M3 9h7M3 14h7M3 19h18',r(13,8,8,7,1.2)],
   ['text-wrap-right','图片右绕排','M3 4h18M14 9h7M14 14h7M3 19h18',r(3,8,8,7,1.2)],
   ['text-pull-quote','段落引文','M3 4h18M4 9v3H7V9H4m3 3-2 3m5-6v3h3V9h-3m3 3-2 3M3 20h18m-5-10h5m-5 4h5'],
   ['text-line-spacing','行间距调节','M5 4v16m-3-13 3-3 3 3M2 17l3 3 3-3M11 5h10M11 12h8m-8 7h10']
  ])
 ],
 time:[
  ...group(stopwatch,[
   ['stopwatch-start','开始计时','m10 9.5 5.5 3.5-5.5 3.5Z'],
   ['stopwatch-hold','暂停计时','M10 10v6m4-6v6'],
   ['stopwatch-lap','分段计时','M12 13V8.5m0 4.5 3 2'],
   ['stopwatch-done','计时完成','m8.2 13 2.6 2.6 5.2-5.2']
  ]),
  ...group(dates,[
   ['calendar-range','选定日期段','M9 15h6',c(7.5,15,1.5)+c(16.5,15,1.5)],
   ['calendar-weekend','周末日程','M6 13h.1m3 0h.1m3 0h.1M6 17h.1m3 0h.1m3 0h.1',r(15.4,12,3,6,.8)],
   ['calendar-confirmed','已约时间','m8.2 15 2.7 2.7 5.5-5.5'],
   ['calendar-next','下个日期','M8 15h8m-3-3 3 3-3 3']
  ]),
  ...group('',[
   ['time-window','可用时段','M3 5v14m18-14v14M3 12h4m10 0h4',r(7,8,10,8,2)],
   ['time-range-open','起止时间','M3 7h18M3 17h18M8 4v6m8 4v6'],
   ['time-lapse','延时拍摄','M4 12a8 8 0 1 1 8 8M4 12 2 9m2 3 3-2M12 7v5l3 2M3 16h.1M6 19h.1'],
   ['time-next-alarm','下次响铃','M3 6q.3-2 3.5-3.5M21 6q-.3-2-3.5-3.5M7 19l-1 2.5m11-2.5 1 2.5M12 9v4l3 1',c(12,12.7,7.6)]
  ])
 ],
 tools:[
  ...group(p('M3 6h18v12H3Z'),[
   ['rule-metric','公制直尺','M6 6v4m3-4v2m3-2v4m3-4v2m3-2v4M6 14h5'],
   ['spirit-level','水平仪','M3 12h4m10 0h4M10 9v6m4-6v6',r(7,9,10,6,2)],
   ['angle-guide','直角靠尺','M6 9v6h11Z'],
   ['drafting-guides','绘图模板','m12.8 14.5 2.6-5 2.6 5Z',c(8.1,12,2.35)]
  ]),
  ...group('',[
   ['paint-roller-wide','宽滚筒刷','M18 6h2a1 1 0 0 1 1 1v4l-9 2v2',r(2.5,3,15.5,6)+r(10.5,15,3,6,1)],
   ['paint-flat-brush','平头画刷','M4 3h16v9q0 2-2 2h-4v5a2 2 0 0 1-4 0v-5H6q-2 0-2-2ZM4 10h16M8 3v3m4-3v2'],
   ['paint-sample','色板比对','M9 17 17 9l4 4-8 8H6m3-12 5-6 4 3-9 10',r(3,3,6,18,1.4)+c(6,17.5,.65)],
   ['paint-dropper','取色滴管','m4 17 10-10 3 3L7 20l-4 1Zm8-12 7 7m-4-4 4-4a1.5 1.5 0 0 1 2 2l-4 4M7 14h5']
  ]),
  ...group('',[
   ['repair-driver','维修起子','M10 12V6L9 4l3-2 3 2-1 2v6M8 12h8v5a4 4 0 0 1-8 0Zm4 3v3'],
   ['repair-wrench','开口扳手','M19 9q3 6-4 6l-6 6a3 3 0 0 1-4-4l6-6q-1-7 5-8l-2 4 3 3 4-2Z',c(7.2,18.4,.7)],
   ['repair-nut','六角螺母','M12 2 21 7v10l-9 5-9-5V7Z',c(12,12,4.5)],
   ['repair-ring-key','套筒工具','M8 10 6 6l3-4h6l3 4-2 4-2 1v8a2 2 0 0 1-4 0v-8Zm2-4h4']
  ])
 ],
 ui:[
  ...group(windowFrame,[
   ['view-master-detail','左右详情布局','M9 8v12m-4-8h1m-1 4h1m6-4h6m-6 4h4'],
   ['view-status-bar','底部状态栏','M2 15.5h20m-16 2.3h.1M9 17.8h4'],
   ['view-split-rows','上下分栏','M2 14h20M14 8v6m-6 0v6'],
   ['view-dialog','弹窗布局','M9 14h6',r(6,10.8,12,6.5,1.2)]
  ]),
  ...group('',[
   ['nav-breadcrumb','路径导航','M2.5 12h4m3-3 3 3-3 3m6-3h6'],
   ['nav-pager','分页导航','m5 9-3 3 3 3m14-6 3 3-3 3M11 11l1-1v4',r(8,6.5,8,11,2)],
   ['nav-tabs-raised','标签页导航','M2 9h3V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3h10v10H2ZM15 5h5'],
   ['nav-drawer','抽屉菜单','M10 4v16M5 8h2m-2 4h2m-2 4h2m9-7-3 3 3 3',r(2,4,20,16)]
  ]),
  ...group('',[
   ['widget-stepper','数字步进器','M8 6v12m8-12v12M4 12h2m12 0h2m-1-1v2m-8-2 1-1v4',r(1.7,6,20.6,12,2.2)],
   ['widget-slider','范围滑杆','M2 8h3m4 0h13M2 16h13m4 0h3',c(7,8,2)+c(17,16,2)],
   ['widget-accordion','折叠面板','M3 11h18M6 7h5m4-1 2 2 2-2M6 15h12m-12 3h7',r(3,3,18,18)],
   ['widget-drag','拖动排序','M4 8h.1m3 0h.1M4 12h.1m3 0h.1M4 16h.1m3 0h.1M11 8h9m-9 4h9m-9 4h9']
  ])
 ],
 users:[
  ...group(c(12,7.4,4.25)+p('M3 21v-1c0-4 4-6 9-6s9 2 9 6v1'),[
   ['profile-tie','职业头像','m9 14.6 3 3 3-3m-3 3v3.5'],
   ['profile-headphones','客服头像','M5 8a7 7 0 0 1 14 0M5 8v3m14-3v3'],
   ['profile-hat','毕业生头像','M5 4.8h14M6 5v4m3 6 3 4 3-4'],
   ['profile-glasses','眼镜头像','M8.3 7h7.4M10 7v1m4-1v1']
  ]),
  ...group(contact,[
   ['contact-phone','电话名片','M14 9q0 5 5 5m-5-5h1.5m3.5 5v-1.5'],
   ['contact-address','地址名片','M14.2 11l2.3-2.2 2.3 2.2v3.5h-4.6Z'],
   ['contact-lines','详细名片','M14 9h5m-5 3h4m-4 3h5'],
   ['contact-approved','认证名片','m13.7 12 2 2 3.7-4']
  ]),
  ...group('',[
   ['group-mentoring','一对一辅导','M2 19q0-5 5-5t5 5m2 0q0-3.5 4-3.5t4 3.5',c(7,8.1,3.1)+c(18,10.6,2.2)],
   ['group-discussion','群组讨论','M2 21q0-3.3 4-3.3t4 3.3m4 0q0-3.3 4-3.3t4 3.3M6 3h12v5h-4l-3 2V8H6Z',c(6,13.5,2.1)+c(18,13.5,2.1)],
   ['group-handoff','转交成员','M2 20q0-4 4-4t4 4m4 0q0-4 4-4t4 4M7 6h10m-3-3 3 3-3 3',c(6,11.4,2.4)+c(18,11.4,2.4)],
   ['group-lead','团队负责人','M6.4 20q0-5 5.6-5t5.6 5M2 17q0-3 3-3m14 0q3 0 3 3',c(12,8.8,3.3)+c(4,10.5,1.65)+c(20,10.5,1.65)]
  ])
 ],
 video:[
  ...group(clipFrame,[
   ['clip-play','播放片段','m10 9 5 3-5 3Z'],
   ['clip-pause','暂停片段','M10 9.5v5m4-5v5'],
   ['clip-end','结束片段','',r(9.5,9.5,5,5,.5)],
   ['clip-record','录制片段','',c(12,12,2.7)]
  ]),
  ...group(slate,[
   ['slate-take','拍摄场次','M8 13h8m-8 4h5'],
   ['slate-play','场记预览','m10 12 5 3-5 3Z'],
   ['slate-audio','同步录音','M7 14v2m3-4v6m4-5v4m3-3v2'],
   ['slate-approved','镜头通过','m8 15 2.7 2.6 5.4-5.4']
  ]),
  ...group(p('M3 19h18M6 16v6m12-6v6'),[
   ['timeline-in','设置入点','M4 4v9m0-4.5h13m-4-4 4 4-4 4'],
   ['timeline-out','设置出点','M20 4v9m0-4.5H7m4-4-4 4 4 4'],
   ['timeline-key','插入关键帧','M12 3 17 8l-5 5-5-5Z'],
   ['timeline-trim','剪辑区间','M8 4H5v9h3m8-9h3v9h-3M9 8.5h6']
  ])
 ],
 weather:[
  ...group(cloud,[
   ['forecast-drizzle','零星小雨','M8 18v.2m4 2v.2m4-2.4v.2'],
   ['forecast-showers','阵雨','m8 17-2 4m7-4-2 4m7-4-2 4'],
   ['forecast-thunder','雷雨','m12 16-2 3h4l-2 3M6 17l-1 2m14-2-1 2'],
   ['forecast-fog','云下薄雾','M5 17.5h10m-6 3h10']
  ]),
  ...group(p('M2 14.5h20M5 14.5a7 7 0 0 1 14 0M12 2v2m-8 1 1.5 1.5M20 5l-1.5 1.5'),[
   ['sun-horizon','日照时段','M6 18h12m-9 3h6'],
   ['sun-upward','日出时间','M12 12V8m-2 2 2-2 2 2M5 19h14'],
   ['sun-downward','日落时间','M12 8v4m-2-2 2 2 2-2M5 19h14'],
   ['sun-coast','海面日照','M2 19q2.5-3 5 0t5 0 5 0 5 0']
  ]),
  ...group(p('M5.5 13.5V5a2.8 2.8 0 1 1 5.6 0v8.5a4.6 4.6 0 1 1-5.6 0ZM8.3 17v-6'),[
   ['temp-rising','升温','M17.4 16V6m-3 3 3-3 3 3'],
   ['temp-falling','降温','M17.4 6v10m-3-3 3 3 3-3'],
   ['temp-scale','温度刻度','M15 6h5m-5 4h3m-3 4h5'],
   ['temp-dew','露点温度','M17.5 6q-3 4.8-3 6.3a3 3 0 0 0 6 0q0-1.5-3-6.3Z']
  ])
 ]
}

