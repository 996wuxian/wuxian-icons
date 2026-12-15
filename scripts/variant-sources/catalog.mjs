// 24 × 24. Inherit fill="none" and round stroke from the host.
export const catalogIdeas={}
const p=d=>'<path d="'+d+'"/>', c=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>', r=(x,y,w,h,b=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+b+'"/>'
const tr=(t,g)=>'<g transform="'+t+'">'+g+'</g>',turn=(n,g)=>n?tr('rotate('+n+' 12 12)',g):g
const raw=s=>s[0]==='<'?s:p(s)
function set(id,rows){catalogIdeas[id]=rows.map(([n,z,s])=>[n,z,raw(s)])}
const dirs=['right','down','left','up'], zdirs=['右','下','左','上']
function directions(type,label,d){return dirs.map((s,i)=>[type+'-'+s,'向'+zdirs[i]+label,turn(i*90,raw(d))])}
set('arrows',[
 ...directions('ribbon-arrow','宽箭头','M3 10a1 1 0 0 1 1-1h8V5q0-2 1.6-.8l7 6.5a1.75 1.75 0 0 1 0 2.6l-7 6.5Q12 21 12 19v-4H4a1 1 0 0 1-1-1Z'),
 ...directions('double-fold','连续翻页','M5 5l6 6q1 1 0 2l-6 6M13 5l6 6q1 1 0 2l-6 6'),
 ...directions('waypoint-arrow','从起点出发',c(5.2,12,2.7)+p('M8 12h13m-6-6 6 6-6 6'))
])
const mir=g=>tr('translate(24 0) scale(-1 1)',g)
function pair(n,a,b,d){return [[n+'-left',a,raw(d)],[n+'-right',b,mir(raw(d))]]}
set('arrows-action',[
 ...pair('return-curve','撤销操作','重做操作','M9 3 3 9l6 6M3 9h11a7 7 0 0 1 7 7v4'),
 ...pair('u-bend','向左掉头','向右掉头','M20 21V10a7 7 0 0 0-14 0v8m-4-4 4 4 4-4'),
 ['pull-apart','拆分路径','M12 21v-7q0-4-4-4H4V4M1.8 6.5 4 4l2.5 2.5M12 14q0-4 4-4h4V4m-2.5 2.5L20 4l2.2 2.5'],
 ['join-streams','合并路径','M4 21v-3q0-4 4-4t4-4V3M20 21v-3q0-4-4-4t-4-4M7.5 7.5 12 3l4.5 4.5'],
 ['tray-receive','下载到本地','M12 2v13m-5-5 5 5 5-5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3'],
 ['tray-release','从本地上传','M12 15V2M7 7l5-5 5 5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3'],
 ['swap-lanes','双向交换','M3 7h18l-4-4M21 17H3l4 4'],
 ['shuffle-lanes','随机换序','M3 6h2c7 0 7 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 4-2.3M15 8.3Q17 6 19 6h2m-3-3 3 3-3 3'],
 ['unfold-corners','对角展开','M4 10V4h6M4 4l6 6M20 14v6h-6m6 0-6-6'],
 ['fold-corners','对角收拢','M4 4l6 6M4 10h6V4M20 20l-6-6m6 0h-6v6']
])
const orb=c(12,12,9.4), sunray=p('M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5')
const nova='M12 2q1 9 10 10-9 1-10 10-1-9-10-10Q11 11 12 2Z'
set('astronomy',[
 ['sun-corona','太阳日冕',sunray+c(12,12,5.3)],
 ['solar-eclipse','日环食',orb+c(13.8,11,5.7)],
 ['lunar-sea','月球环形山',orb+c(8.8,9.2,2.1)+c(15.5,14.2,1.7)+p('M9.5 16h.1M15.4 7.5h.1')],
 ['waxing-crescent','娥眉月','M16.8 3.8A9.5 9.5 0 1 0 20 17.5 8.8 8.8 0 0 1 16.8 3.8Z'],
 ['moon-terminator','半月明暗线',orb+p('M12 2.6c-6 4-6 14.8 0 18.8M14.5 7h2M13.5 12H19m-4.5 5h2')],
 ['banded-planet','条纹行星',orb+p('M3.5 8q6 4 15.8-2M3 15q9 3 18-4')],
 ['tilted-rings','行星光环',c(12,12,7.4)+p('M17 6.3c8-1 6 3-3 7.4S-2 19 4.5 13')],
 ['twin-orbit','双星系统',c(7,9,3.5)+c(17,15,3.5)+p('M12 5q7-1 9 5M12 19q-7 1-9-5')],
 ['guiding-star','北极星',nova],
 ['star-trail','流星轨迹','M9 10q.7 5 6 6-5.3.8-6 6-.8-5.2-6-6 5.2-1 6-6ZM11 7l4-4m-2 8 8-8m-4 10 4-4'],
 ['comet-tail','彗尾','M4.5 12C9 7.5 17 6 21 3c-2.7 6-2.8 12-8 16.5a5.7 5.7 0 0 1-8.5-7.5ZM7 14q-2 3 1.5 4M12 12l3-3'],
 ['constellation-path','星座连线',c(4,8,1.7)+c(10,17,2)+c(16,6,1.7)+c(20,14,1.5)+p('M5 9.5l4 5.9m2-.2 4.2-7.7m1.6 0 2.6 5.1')]
])
const house=p('M3 10.5q0-1.1.9-1.8l6.9-5.2a2 2 0 0 1 2.4 0l6.9 5.2q.9.7.9 1.8V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z')
const tower=r(5,2,14,19,2)+p('M2 21h20'), lintel=p('M2 8 11 3.2q1-.5 2 0L22 8ZM2 21h20M4 18h16')
const gate=p('M9.5 21v-5a2.5 2.5 0 0 1 5 0v5'), panes=p('M9 6h1m4 0h1M9 10h1m4 0h1')
set('building',[
 ['gable-door','独栋住宅',house+gate+c(12,9,1.35)],
 ['garage-shutter','卷帘车库',house+p('M7 21v-8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8M7 14h10M7 17h10')],
 ['garden-house','温室花房',house+p('M12 18v-4C6 14 7 10 7 10c4 0 5 1.8 5 4q0-5 5-5 0 5-5 5')],
 ['cabin-bunk','民宿客房',house+p('M6 11v7m0-3h12v3m-7-3v-3h4q3 0 3 3')+c(8.5,12,1)],
 ['office-lobby','办公楼入口',tower+panes+gate],
 ['hospital-wing','门诊楼',tower+p('M12 6v5m-2.5-2.5h5M9 21v-6h6v6')],
 ['apartment-balcony','公寓阳台',tower+p('M9 6h6m-7 3h8m-7 5h6m-7 3h8M12 6v3m0 5v3')],
 ['hotel-front','酒店大楼',tower+p('M9 6v5m6-5v5M9 8.5h6')+gate],
 ['marble-hall','柱廊大厅',lintel+p('M5 8v10m4.7-10v10m4.6-10v10M19 8v10')],
 ['museum-arch','博物馆拱门',lintel+p('M5 8v10M19 8v10M9 18v-4a3 3 0 0 1 6 0v4')],
 ['chapel-bell','礼堂钟楼',p('M4 21h16M6 21V9l6-7 6 7v12M9.5 21v-5h5v5')+c(12,10,2.1)],
 ['city-skyline','城市楼群','M2 21h20M3 21V10l6-2v13M9 8V4l7-2v19m0-10 5 2v8M12.5 7v1m0 4v1m0 4v1']
])
const casebox=r(2,6.5,20,14.5,3)+p('M8 6.5V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5')
const board=r(2.5,3,19,14,2)+p('M12 17v4m-4 1 4-2 4 2')
const pass=r(3,5,18,16,2.8)+p('M9 5V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2')
set('business',[
 ['brief-clasp','商务公文包',casebox+p('M2 11q3 2 8 2m4 0q5 0 8-2')+r(10,11.5,4,4,1)],
 ['brief-sales','销售业务',casebox+p('M6.5 17v-2m5.5 2v-5m5.5 5V10')],
 ['brief-contract','签约完成',casebox+p('M7.5 13.5l3 3 6-6')],
 ['brief-openings','招聘职位',casebox+c(12,12,2)+p('M8 18q.3-3 4-3t4 3')],
 ['brief-expansion','拓展业务',casebox+p('M8 13.8h8M12 10v7.6')],
 ['pitch-growth','增长演示',board+p('M6 13l4-4 3 2.5 5-5m-4 0h4v4')],
 ['pitch-market','市场份额',board+c(12,10,4.1)+p('M12 6v4l3 2.5')],
 ['pitch-forecast','业绩走势',board+p('M5.5 12.5 9 8l3 5 3-6 3.5 3.5')],
 ['pitch-bullets','演讲提纲',board+p('M6.5 8h.1m3 0h8M6.5 12h.1m3 0h5')],
 ['staff-id','员工工牌',pass+c(8.5,11,1.9)+p('M5.5 17q.2-3 3-3t3 3M14 10h4m-4 4h3')],
 ['staff-entry','门禁卡',pass+p('M7 17V9m3 8V9m4 8V9m3 8V9')],
 ['visitor-pass','访客通行证',pass+p('M7 12h10m-3-3 3 3-3 3M9 18h6')]
])
const tel=p('M3 4.2q1.2-1.7 3.5-1.4 1.3.1 1.7 1.4l1.3 4Q10 9.5 8.8 10.4L7.7 11.5q1.8 3.1 4.9 4.9l1.2-1.2q.9-1 2.2-.6l4 1.3q1.3.4 1.3 1.8.1 2.1-1.7 3.4-1.5 1.1-4.9-.1A19.2 19.2 0 0 1 3 9Q1.8 5.8 3 4.2Z')
const end=p('M3 18q-2-1-1-3.5c2.5-6 17.5-6 20 0q1 2.5-1 3.5l-3.2.8q-2.1.4-2.3-1.7l-.1-2a14 14 0 0 0-6.8 0l-.1 2q-.2 2.1-2.3 1.7Z')
const cans=p('M3 13v-2a9 9 0 0 1 18 0v2')+r(2.3,11,4.7,7,1.8)+r(17,11,4.7,7,1.8)
set('call',[
 ['receiver-in','来电接入',tel+p('M21 3l-7 7m0-5v5h5')],
 ['receiver-out','拨出电话',tel+p('M14 10l7-7m-5 0h5v5')],
 ['receiver-ring','电话响铃',tel+p('M13.5 6.5q4 0 4 4M13.5 2.5q8 0 8 8')],
 ['receiver-hold','通话保持',tel+p('M15 4v6m5-6v6')],
 ['receiver-live','通话中',tel+p('M13.5 8V6m3.5 5V3m3.5 6V5')],
 ['receiver-record','通话录音',tel+c(17.5,7,3.2)],
 ['hangup-reject','拒绝来电',end+p('M9.5 3l5 5m0-5-5 5')],
 ['hangup-missed','未接来电',end+p('M5 3l7 5 7-5m-14 4V3h4')],
 ['hangup-wait','等待接听',end+p('M7 5.5h.1m4.9 0h.1m4.9 0h.1')],
 ['headset-support','客服通话',cans+p('M19 18q-1 3-5 3h-2')+r(9,20,4,2,1)],
 ['headset-monitor','语音监听',cans+p('M9.5 11v3M12 8v9m2.5-6v3')],
 ['headset-voip','网络通话',cans+p('M8 9q4-4 8 0m-6 3q2-2 4 0m-2 3h.1')]
])
const monitor=r(2,3,20,14,2.5)+p('M12 17v4M7.5 21h9'),handset=r(5.3,2,13.4,20,3)+p('M10.5 18.7h3'),wrist=r(5,6,14,12,3.5)+p('M8 6l.6-4h6.8l.6 4M8 18l.6 4h6.8l.6-4')
set('devices',[
 ['monitor-prompt','终端显示器',monitor+p('M6 7l3 3-3 3m6 0h5')],
 ['monitor-movie','视频播放屏',monitor+p('M10 6.5v7l6-3.5Z')],
 ['monitor-wake','唤醒屏幕',monitor+p('M12 5.5v4M9 7.5a4 4 0 1 0 6 0')],
 ['monitor-window','桌面窗口',monitor+r(6.5,6.5,11,7,1)+p('M10 6.5v7')],
 ['handset-charge','手机充电',handset+p('M13 5.5 9 11h4l-2 4')],
 ['handset-signal','手机信号',handset+p('M9 14v-1m3 1v-4m3 4V7')],
 ['handset-unlock','手机解锁',handset+r(9,9.5,6,5,1)+p('M10 9.5v-2a2 2 0 0 1 4-.5')],
 ['handset-scan','手机扫码',handset+p('M8.5 8V6h2m3 0h2v2m0 5v2h-2m-3 0h-2v-2M9 10.5h6')],
 ['wrist-clock','腕表时间',wrist+p('M12 9v3l2.5 1.5')],
 ['wrist-rhythm','腕表心率',wrist+p('M7.5 12H10l1.2-3 1.6 6 1.2-3h2.5')],
 ['wrist-steps','腕表步数',wrist+p('M8.5 14h2v-2h3v-2h2')],
 ['wrist-alert','腕表震动',wrist+p('M2 9v6m20-6v6M12 9v3m0 2.5v.1')]
])
const eyes='M8 10v1m8-1v1',sunny='M6.5 11q1.5-3 3 0m5 0q1.5-3 3 0',smile='M8.5 15q3.5 4 7 0', frown='M9 17q3-4 6 0'
const face=(a,b)=>c(12,12,9.7)+raw(a)+raw(b)
const cat=(a,b)=>p('M3.5 10 3 3.8q0-1 1-.5L9 6q3-1 6 0l5-2.7q1-.5 1 .5l-.5 6.2C25 25-1 25 3.5 10Z')+raw(a)+raw(b)
const bot=(a,b)=>r(4,6,16,15,4)+p('M2 12v3m20-3v3M12 6V4')+c(12,3,1.2)+raw(a)+raw(b)
set('faces',[
 ['mood-peaceful','安心微笑',face(eyes,smile)],
 ['mood-beaming','开怀大笑',face(sunny,'M8 14h8a4 4 0 0 1-8 0Z')],
 ['mood-playful','调皮眨眼',face('M8 10v1m6 0 2-1 2 1',smile)],
 ['mood-frozen','目瞪口呆',face(eyes,c(12,16,2.2))],
 ['mood-blue','闷闷不乐',face('M6.5 10 10 8m4 0 3.5 2',frown)],
 ['mood-irritated','生气皱眉',face('M6.5 8 10 10m4 0 3.5-2',frown)],
 ['kitten-purr','猫咪满足',cat('M6.5 12q1.5-2.5 3 0m5 0q1.5-2.5 3 0','M9 16q1.5 2 3 0 1.5 2 3 0')],
 ['kitten-meow','猫咪呼唤',cat('M8 11v1m8-1v1',c(12,16,1.8))],
 ['kitten-drowsy','猫咪犯困',cat('M6.5 12q1.5 2 3 0m5 0q1.5 2 3 0','M11 16h2')],
 ['robot-greeting','机器人问好',bot('M8.5 11v1m7-1v1','M9 16q3 3 6 0')],
 ['robot-thinking','机器人思考',bot('M8 12l2-1m4 0 2 1','M10 17l4-1')],
 ['robot-offline','机器人休眠',bot('M7.5 12h2m5 0h2','M10 16h4')]
])
const folded=p('M6.5 2h7q1 0 1.7.7l4.1 4.1Q20 7.5 20 8.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2ZM14 2.2V6a2 2 0 0 0 2 2h3.8')
const pile=r(6,2,14,17,2.4)+p('M3 6v13q0 3 3 3h10'),bill=p('M5 3a1 1 0 0 1 1.5-.9L9 3.5 12 2l3 1.5 2.5-1.4A1 1 0 0 1 19 3v18q0 1.2-1.1.6L15 20l-3 1.5L9 20l-2.9 1.6Q5 22.2 5 21Z')
set('files',[
 ['folio-lines','文字文稿',folded+p('M8 8h2M8 13h8m-8 4h6')],
 ['folio-source','源码文件',folded+p('M10 11.5 7 14.5l3 3m4-6 3 3-3 3')],
 ['folio-column','柱状图文件',folded+p('M8 17v-3m4 3v-7m4 7v-5')],
 ['folio-audio','音轨文件',folded+p('M7.5 13v2m3-5v8m3-7v6m3-4v2')],
 ['folio-grid','表格文件',folded+r(7.5,11,9,7,1)+p('M7.5 14.5h9M11 11v7')],
 ['folio-playback','影片文件',folded+p('M10 10.5v7l6-3.5Z')],
 ['pile-review','批量审核',pile+p('M9.5 10.5l2.5 2.5 4.5-5')],
 ['pile-text','多页稿件',pile+p('M10 7h6m-6 4h6m-6 4h3')],
 ['pile-photo','多张照片',pile+p('M6.5 15l5-5 3.5 3.5 2-2 3 3')+c(15.3,6.7,1.2)],
 ['slip-items','消费明细',bill+p('M8.5 8h4m3 0h.1m-7.1 4h4m3 0h.1m-7.1 4h7')],
 ['slip-redeem','核销凭单',bill+p('M8.5 12l2.5 2.5 4.5-5')],
 ['slip-barcode','条码凭证',bill+p('M8.5 8v8m3.5-8v8m3.5-8v8')]
])
const folder=p('M2 6.5A2.5 2.5 0 0 1 4.5 4h4q1 0 1.7.7L12 6.5h7.5A2.5 2.5 0 0 1 22 9v9a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18Z')
const opened=p('M2 17V6q0-2 2-2h5l3 2h6q2 0 2 2v2M2 17l2.2-5.5Q4.7 10 6.2 10h14.3q2.1 0 1.5 2l-2.2 6.5q-.5 1.5-2 1.5H4.5Q2 20 2 17Z')
const drawer=r(2,3,20,5,1.5)+p('M4 8v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8')
set('folders',[
 ['directory-workspace','工作目录',folder+p('M7 17v-5h10v5ZM10 12v-2h4v2')],
 ['directory-images','图片目录',folder+p('M6 17l4-4 2.5 2.5 2-2L18 17Z')+c(14.3,10.5,1)],
 ['directory-songs','歌曲目录',folder+p('M12 15V10l4 1')+c(10,15.5,2)],
 ['directory-video','影片目录',folder+p('M10 10v7l6-3.5Z')],
 ['directory-person','个人目录',folder+c(12,11.5,2)+p('M7.5 17.5q.5-3 4.5-3t4.5 3')],
 ['directory-script','脚本目录',folder+p('M10 11l-3 3 3 3m4-6 3 3-3 3')],
 ['directory-pinned','常用目录',folder+p('M9 6.5v10l3-2 3 2v-10')],
 ['shelf-chosen','选中文件夹',opened+p('M9 15l2 2 4-4')],
 ['shelf-move','移动目录',opened+p('M8 15h8m-2-2 2 2-2 2')],
 ['shelf-more','更多文件夹',opened+p('M8.5 15h.1m3.4 0h.1m3.4 0h.1')],
 ['archive-label','归档目录',drawer+r(8,12,8,4,1)],
 ['archive-store','移入归档',drawer+p('M12 11v6m-3-3 3 3 3-3')]
])
const bowl=p('M2 11h20a10 9 0 0 1-20 0ZM8 21.3h8'),mug=p('M3 8h14v8q0 5-5 5H8q-5 0-5-5ZM17 10h2a3 3 0 0 1 0 6h-2'),toGo=p('M5 7h14l-1.8 13q-.2 1.5-1.7 1.5h-7q-1.5 0-1.7-1.5ZM4 7h16')
const steam=p('M7 7q1-1 0-2t0-2m5 4q1-1 0-2t0-2')
set('food',[
 ['rice-bowl','米饭',bowl+p('M4 11q0-4 3-4 1-3 5-3t5 3q3 0 3 4M10 8h.1m4 0h.1')],
 ['noodle-bowl','拉面',bowl+p('M7 11V6l14-4M10.5 11V7.5L21 6m-7 1v4')],
 ['soup-bowl','热汤',bowl+steam+p('M16 11l4-7')],
 ['salad-bowl','蔬菜沙拉',bowl+p('M4 11C3 4 9 5 12 11M13 10q1-7 7-7 1 5-4 8M9 6q3-6 6 0')],
 ['mug-steam','热咖啡',mug+steam],
 ['mug-teabag','袋泡茶',mug+p('M8 8v5m0-5q0-5 6-5')+r(6,13,4,4,1)],
 ['mug-love','爱心拿铁',mug+p('M10 17c-7-4-3-8 0-5 3-3 7 1 0 5Z')],
 ['cup-boba','珍珠奶茶',toGo+p('M12 7l2-5h4M6 12q3 2 6 0t6 0M9 16h.1m3 2h.1m3-2h.1')],
 ['cup-soda','气泡饮料',toGo+p('M10 7 8 2H5')+c(14,11,1.3)+c(10,15,1.3)+p('M14 17h.1')],
 ['cup-takeout','外带咖啡',toGo+p('M6 7l1-4h10l1 4M6 11h12M7 17h10')],
 ['toast-butter','黄油吐司',p('M5 12a4.5 4.5 0 0 1 1-8.5q6-2 12 0a4.5 4.5 0 0 1 1 8.5v7q0 2-2 2H7q-2 0-2-2Z')+tr('rotate(-20 12 12)',r(9,9.5,6,5,1))],
 ['sandwich-stack','双层三明治','M3 12 18 3q2-1.1 2 1v16H5q-2 0-2-2ZM3 12h17M3 16h5l2.5 2 2.5-2h7']
])
const offer=p('M2.2 14h3.2v7H2.2ZM5.4 15l3.3-2q1.2-.8 3-.1l3 1.1q1.7.8.6 2.5H11m4 0 4-2.3q2-1.1 3 1.5l-6.8 4.8q-1.5 1-3.3.6L5.4 19')
const tap=p('M8.5 14V9a1.7 1.7 0 0 1 3.4 0v3.3l5.4.9q2.4.4 2 3l-.7 4.2q-.2 1.6-2 1.6h-6.5q-1.4 0-2.5-1.4L4 15.5q-.8-1.3.5-2.2 1-.7 2.2.2l1.8 1.7Z')
const wristHand=p('M6.5 13V7a1.5 1.5 0 0 1 3 0v4m0-4V5a1.5 1.5 0 0 1 3 0v6m0-6V4a1.5 1.5 0 0 1 3 0v7m0-4V7a1.5 1.5 0 0 1 3 0v8q0 7-6.5 7-4 0-6-3l-3-5q-1.2-2.5 1.2-2.6 1.2 0 2.3 1.6')
set('hands',[
 ['palm-care','爱心关怀',offer+p('M12 10C2 4 9 0 12 4c3-4 10 0 0 6Z')],
 ['palm-savings','托管资金',offer+c(12,6,3.8)+p('M12 5v2')],
 ['palm-seedling','守护幼苗',offer+p('M12 10q0-6-5-6 0 5 5 5 0-7 6-7 0 6-6 6')],
 ['palm-home','住房服务',offer+p('M8 10V6l4-4 4 4v4ZM12 10V8')],
 ['palm-drop','节约用水',offer+p('M12 2q-3.5 4-3.5 5a3.5 3.5 0 0 0 7 0q0-1-3.5-5Z')],
 ['tap-press','轻触一下',tap+p('M5.5 9a4.7 4.7 0 0 1 9.4 0')],
 ['tap-hold','按住不放',tap+p('M3 8a7.3 7.3 0 0 1 14.5 0M8 4.5h4.5')],
 ['tap-swipe','横向滑动',tap+p('M3 4h18M5 2 3 4l2 2m14-4 2 2-2 2')],
 ['tap-drag-up','向上拖动',tap+p('M15.5 9V2m-3 3 3-3 3 3')],
 ['tap-tick','点击确认',tap+p('M11.5 3.5 15 7l5-5')],
 ['palm-raised','举手示意',wristHand],
 ['hand-victory','胜利手势','M8 12 5 5q-.6-2 1-2.5 1.3-.4 2 1l4 7 2.5-7Q15 2 16.5 2.5q1.4.5 1 2L16 10q2-1 2.8 1l1 4q0 7-7 7-5 0-7.5-5L4 14q-.7-2.3 1.5-2.3l5.5.8q2.5.6 1 3H9m7-5.5-1 4']
])

