// Original line and filled artwork, designed at 24 and checked at 16 pixels.
// A filled form uses connected silhouettes with real transparent openings.
const p=(d,a='')=>'<path d="'+d+'"'+(a?' '+a:'')+'/>';
const r=(x,y,w,h,rx=1.6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>';
const c=(x,y,z)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'"/>';
const mark=(kind,art)=>'<g data-work-motion="'+kind+'">'+art+'</g>';
const rounded=(d)=>p(d,'fill="currentColor" stroke="none"');
const pair=(label,line,solid,kind='plain')=>[label,line,solid,kind];
const filled=(slab,cut='',more='')=>({slab,cut,more});
const board=r(3,4,18,16,3.2);
const chartAxes=p('M3.5 4.2v13.55c0 1.47.88 2.05 2.2 2.05H21');
const screen=r(2.8,4.1,18.4,14.65,3.35);
const gitBasic=p('M6.6 8.8v6.4')+c(6.6,6.45,2.18)+c(6.6,17.55,2.18);
const change=(d,width=1.9)=>p(d,'fill="none" stroke="currentColor" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"');
const pane=(label,grid,lineDetail='',cut=lineDetail,more='',kind='plain')=>pair(label,board+p(grid)+lineDetail,filled(board,p(grid)+cut,more),kind);
const rowsA='M10.9 11.25h1.1m3 0h1.1m-5.2 4.0h1.1m3 0h1.1';
const firstRow=rounded('M6.3 5.15h11.4a1.65 1.65 0 0 1 0 3.3H6.3a1.65 1.65 0 0 1 0-3.3Z');
const firstCol=rounded('M6.45 5.7A1.65 1.65 0 0 1 8.1 7.35v9.3a1.65 1.65 0 1 1-3.3 0v-9.3a1.65 1.65 0 0 1 1.65-1.65Z');
const shiftRow=mark('scroll-y',p('M6.25 12.7h4.1m3.25 0h4.15m-11.5 3.5h4.1m3.25 0h4.15'));
const shiftCol=mark('scroll-x',p('M11.3 7.8h1.45m3.3 0h1.45m-6.2 4.2h1.45m3.3 0h1.45m-6.2 4.2h1.45m3.3 0h1.45'));
const sum=p('M15.55 12.2h-5.2l2.1 2.3-2.1 2.35h5.2');
const sortUp=p('M16.25 16.5V10m-2.25 2.15 2.25-2.2 2.25 2.2');
const sortDn=p('M16.25 10v6.5m-2.25-2.15 2.25 2.2 2.25-2.2');
const squareSelect=p('M7.6 13.2v-1.15c0-.8.5-1.3 1.3-1.3h1.05m6.45 2.45v-1.15c0-.8-.5-1.3-1.3-1.3h-1.05m-6.45 3.95v1.15c0 .8.5 1.3 1.3 1.3h1.05m6.45-2.45v1.15c0 .8-.5 1.3-1.3 1.3h-1.05');
const tbl={
 'grid-freeze-row':pane('冻结首行','M3.5 9.55h17',firstRow+shiftRow,shiftRow),
 'grid-freeze-column':pane('冻结首列','M9.65 4.45v15.1',firstCol+shiftCol,shiftCol),
 'grid-freeze-cross':pane('冻结行列','M3.55 9.35h16.9M9.05 9.35v10.15',p('M6.25 6.65h11.5M6.1 12.25v4.55','stroke-width="2.5"')+mark('scroll-x',p(rowsA)),mark('scroll-x',p(rowsA))),
 'grid-merge-cells':pane('合并单元格','M3.55 10h16.9M3.55 14.75h16.9M9 4.5v5.4m6-5.4v5.4m-6 4.95v4.55m6-4.55v4.55',mark('settle',p('M8.6 12.35h6.8','stroke-width="2.25"')),p('M8.6 12.35h6.8','stroke-width=".95"')),
 'grid-split-cell':pane('拆分单元格','M3.55 9.35h16.9M3.55 15.25h16.9M9.2 4.6v4.55m5.6-4.55v4.55M9.2 15.3v4.15m5.6-4.15v4.15',mark('settle',p('M12 10.9v2.8m-4.5-1.4h2.2m4.6 0h2.2')),p('M12 10.85v2.9m-4.5-1.45h2.25m4.5 0h2.25')),
 'grid-pivot-matrix':pane('数据透视表','M3.55 9.3h16.9m-11.1.2v9.95',mark('settle',p('M11.9 16.85h5.0m-2.3-5.2v5.05m-2-3.1 2-2 2 2')),p('M11.9 16.85h5m-2.3-5.2v5.05m-2-3.1 2-2 2 2')),
 'grid-conditional-format':pane('条件格式','M3.55 9.5h16.9M10.1 9.65v9.8',rounded('M5.65 12h2.15v1.9H5.65zM5.65 15.25H7.8v1.9H5.65z')+mark('settle',p('m12.5 15.6 1.6 1.5 3.35-3.7')),p('M5.7 12.7h1.75m-1.75 3.55h1.75m5.05-.65 1.6 1.5 3.35-3.7')),
 'grid-cell-trend':pane('单元格趋势','M3.55 9.4h16.9M9.05 9.4v10.15',p('M5.6 12.8h1.3m-1.3 3.35h1.3')+mark('settle',p('m11.4 16.55 2.1-2.6 1.75 1.6 2.95-3.6')),p('m11.4 16.55 2.1-2.6 1.75 1.6 2.95-3.6')),
 'grid-column-filter':pane('列条件筛选','M3.55 9.1h16.9M10 9.1v10.35',p('M5.9 12.55h1.75m-1.75 3.4h1.75m4.9-4h5.05c.6 0 .75.46.4.85l-1.7 1.95v2.2l-1.8 1v-3.2l-1.9-2.15')),
 'grid-sort-ascending':pane('表格升序','M3.55 8.9h16.9m-9.4.15v10.4',p('M5.9 12.25h2.3m-2.3 3.35h2.3')+mark('scroll-y',sortUp),p('M5.9 12.25h2.3m-2.3 3.35h2.3')+mark('scroll-y',sortUp)),
 'grid-sort-descending':pane('表格降序','M3.55 8.9h16.9m-9.4.15v10.4',p('M5.9 12.25h2.3m-2.3 3.35h2.3')+mark('scroll-y',sortDn),p('M5.9 12.25h2.3m-2.3 3.35h2.3')+mark('scroll-y',sortDn)),
 'grid-group-rows':pane('分组行','M3.55 9.3h16.9',p('M6.6 12v3.3c0 .9.45 1.3 1.35 1.3h1.35m.6-4.55h7.5m-4.85 4.55h4.85'),p('M6.6 12v3.3c0 .9.45 1.3 1.35 1.3h1.35m.6-4.55h7.5m-4.85 4.55h4.85')),
 'grid-select-range':pane('选中区域','M3.55 8.95h16.9',mark('settle',squareSelect),mark('settle',squareSelect)),
 'grid-total-row':pane('汇总行','M3.55 8.85h16.9m-16.9 3.2h16.9',p('M6.35 15.35h.1')+sum,sum),
 'grid-add-row':pane('插入行','M3.55 9.5h16.9m-16.9 5h6.8',mark('settle',p('M15.45 11.85v5.15m-2.55-2.58h5.1')),mark('settle',p('M15.45 11.85v5.15m-2.55-2.58h5.1')),'status'),
 'grid-add-column':pane('插入列','M9 4.5v15m0-10h11.5',mark('settle',p('M15.25 12.2v5.05m-2.55-2.52h5.1')),mark('settle',p('M15.25 12.2v5.05m-2.55-2.52h5.1')),'status'),
 'grid-hide-column':pane('隐藏列','M3.55 9.35h16.9m-11.2.1v9.75m5.55-9.75v1.95m0 5.85v1.95',p('m12.8 16.1 4.35-4.35'),p('m12.8 16.1 4.35-4.35'),'status'),
 'grid-resize-column':pane('调整列宽','M3.55 9.25h16.9',mark('scroll-x',p('M12 10.85v6.75m-2.6-3.35H6.3m1.4-1.5-1.5 1.5 1.5 1.5m6.9-1.5h3.1m-1.4-1.5 1.5 1.5-1.5 1.5')),p('M12 10.85v6.75m-2.6-3.35H6.3m1.4-1.5-1.5 1.5 1.5 1.5m6.9-1.5h3.1m-1.4-1.5 1.5 1.5-1.5 1.5')),
 'grid-banded-rows':pane('交替行底色','M3.5 8.95h17m-17 6.1h17',p('M6.6 6.55h3.75m-3.75 5.4h3.75m-3.75 5.6h3.75'),p('M6.6 6.55h3.75m-3.75 5.4h3.75m-3.75 5.6h3.75','stroke-width="2.05"')),
 'grid-drop-row':pane('拖动排序行','M3.6 9.15h16.8m-16.8 5.4h7.5',mark('scroll-y',p('M15.4 11.6v6.05m-2.15-4.02 2.15-2.1 2.15 2.1m-4.3 1.93 2.15 2.12 2.15-2.12')),mark('scroll-y',p('M15.4 11.6v6.05m-2.15-4.02 2.15-2.1 2.15 2.1m-4.3 1.93 2.15 2.12 2.15-2.12'))),
 'grid-validate-cell':pane('单元格校验','M3.55 9h16.9M9.65 9.12v10.35',mark('confirm',p('m12.1 14.45 1.85 1.85 3.75-4')),mark('confirm',p('m12.1 14.45 1.85 1.85 3.75-4')),'status'),
 'grid-database-relate':pair('数据表关联',r(2.9,4,10.5,10.25,2.45)+p('M3.4 8.55h9.55M8.1 8.65v5.2')+r(14.05,12.3,7.05,7.7,2.2)+mark('settle',p('M8.1 14.45v2.15c0 1.1.65 1.6 1.65 1.6h4.15')),filled(r(2.9,4,10.5,10.25,2.45)+r(14.05,12.3,7.05,7.7,2.2),p('M4.3 8.35h7.65m-3.82.2v4.2m7.65 3.35h3.6'),change('M8.1 14.35v2.05c0 1.15.53 1.7 1.65 1.7h4.3',1.6))),
 'grid-csv-export':pair('导出表格 CSV',r(3.05,4,13.95,15.5,2.85)+p('M3.5 8.85h13.05m-8.65 0v10.2m-4.25-5.55h7.3')+mark('scroll-y',p('M17.6 11.4v8.65m-2.75-2.55 2.75 2.7 2.75-2.7')),filled(r(3.05,4,12.15,15.5,2.85),p('M3.85 8.85h10.45m-6.2 0v9.95m-4.2-5.4h5.25'),mark('scroll-y',change('M18.2 11.45v8.2m-2.4-2.5 2.4 2.45 2.4-2.45',1.9))),'status'),
 'grid-csv-import':pair('导入表格 CSV',r(3.05,4,13.95,15.5,2.85)+p('M3.5 8.85h13.05m-8.65 0v10.2m-4.25-5.55h7.3')+mark('scroll-y',p('M17.6 20.1v-8.65m-2.75 2.55 2.75-2.7 2.75 2.7')),filled(r(3.05,4,12.15,15.5,2.85),p('M3.85 8.85h10.45m-6.2 0v9.95m-4.2-5.4h5.25'),mark('scroll-y',change('M18.2 19.65v-8.2m-2.4 2.5 2.4-2.45 2.4 2.45',1.9))),'status'),
};
const frameCorners=p('M3.6 9.1V6.7c0-1.7 1.05-2.8 2.8-2.8h2.45m6.3 0h2.45c1.75 0 2.8 1.1 2.8 2.8v2.4m0 5.8v2.4c0 1.7-1.05 2.8-2.8 2.8h-2.45m-6.3 0H6.4c-1.75 0-2.8-1.1-2.8-2.8v-2.4');
const eye='M3.4 12c2.0-3.3 5.04-5.45 8.6-5.45s6.6 2.15 8.6 5.45c-2.0 3.3-5.04 5.45-8.6 5.45S5.4 15.3 3.4 12Z';
const ear='M8.1 15.25c0-1.5-.73-2.45-1.35-3.55C4.7 7.65 7.45 3.7 11.7 3.7c3.8 0 6.25 2.55 6.25 5.6 0 2.3-1.13 3.5-2.73 5.0-1.05.95-1.23 1.9-1.4 2.95-.27 1.6-1.38 2.8-3.03 2.8-1.55 0-2.62-1.15-2.62-2.58';
const navKeys=p('M6.6 9.9h.2m3.25 0h.2m3.25 0h.2m3.25 0h.2m-8.5 3.35h6.95');
const cc=p('M10.6 8.9a2 2 0 0 0-3.25 1.5v1.98a2 2 0 0 0 3.25 1.54m6.17-5.02a2 2 0 0 0-3.25 1.5v1.98a2 2 0 0 0 3.25 1.54');
const accessibility={
 'access-keyboard-nav':pair('键盘导航',r(2.9,5.9,18.2,11.45,3)+navKeys+mark('settle',p('m9.6 20.5 2.4-1.6 2.4 1.6')),filled(r(2.9,5.9,18.2,11.45,3),navKeys,mark('settle',change('m9.6 20.5 2.4-1.6 2.4 1.6')))),
 'access-focus-visible':pair('键盘焦点',mark('settle',frameCorners)+c(12,12,2.1),filled(r(3.6,3.9,16.8,16.2,3.15),p('M8.3 3.9h7.4m-7.4 16.2h7.4M3.6 8.7v6.6m16.8-6.6v6.6')+c(12,12,2.25))),
 'access-contrast':pair('高对比度',c(12,12,8.9)+rounded('M12 3.1a8.9 8.9 0 0 1 0 17.8Z'),filled(c(12,12,9.3),p('M11.3 5a7 7 0 0 0 0 14Z','fill="#000" stroke="none"'))),
 'access-captioning':pair('闭合字幕',screen+mark('confirm',cc),filled(screen,mark('confirm',cc))),
 'access-subtitle-lines':pair('字幕显示',screen+mark('settle',p('M6.2 12.35h3.2m3.35 0h4.95m-11.5 3.35h6.1m3.45 0h1.95')),filled(screen,mark('settle',p('M6.2 12.35h3.2m3.35 0h4.95m-11.5 3.35h6.1m3.45 0h1.95')))),
 'access-reduced-motion':pair('减少动态',p('M3.2 7.25h7.2m-5.1 4.75h4.65m-2.1 4.75h2.8')+r(13.4,6.5,2.4,11,1.05)+r(18.15,6.5,2.4,11,1.05),filled(r(3.05,6.3,7.6,1.9,.95)+r(5.05,11.05,5.6,1.9,.95)+r(7.15,15.8,3.5,1.9,.95)+r(13.05,6.05,2.8,11.9,1.4)+r(18.2,6.05,2.8,11.9,1.4))),
 'access-screen-reader':pair('屏幕阅读器',r(2.75,5.2,11.8,13.6,2.7)+p('M5.7 9.05h5.85M5.7 12.1h4.05m-4.05 3.05h5.85')+mark('settle',p('M17.2 9.7a3.75 3.75 0 0 1 0 4.6m2.3-7.05a7 7 0 0 1 0 9.5')),filled(r(2.75,5.2,11.8,13.6,2.7),p('M5.7 9.05h5.85M5.7 12.1h4.05m-4.05 3.05h5.85'),mark('settle',change('M17.2 9.7a3.75 3.75 0 0 1 0 4.6m2.3-7.05a7 7 0 0 1 0 9.5')))),
 'access-audio-description':pair('音频描述',screen+p('m6.05 14.4 1.63-5.12c.15-.5.75-.5.93 0l1.63 5.12m-3.55-1.92h2.9m3.05-3.5v5.55h1.2a2.77 2.77 0 0 0 0-5.55Z'),filled(screen,p('m6.05 14.4 1.63-5.12c.15-.5.75-.5.93 0l1.63 5.12m-3.55-1.92h2.9m3.05-3.5v5.55h1.2a2.77 2.77 0 0 0 0-5.55Z'))),
 'access-text-scale':pair('放大文字',p('M3.7 18.4 7.3 6.8c.22-.7 1.15-.7 1.38 0l3.6 11.6m-7.2-4.55h5.75')+mark('settle',p('M17.3 6.75v6.9m-3.45-3.45h6.9')),filled(p('M2.7 17.9 6.3 6.35a1.72 1.72 0 0 1 3.35 0l3.6 11.55a1.05 1.05 0 1 1-2 .62l-.92-3.0H5.6l-.92 3.0a1.05 1.05 0 1 1-2-.62ZM6.3 13.35h3.4L8 7.95Z','fill-rule="evenodd"')+mark('settle',r(16.4,6.1,1.85,8.15,.9)+r(13.25,9.25,8.15,1.85,.9)))),
 'access-zoom-region':pair('放大焦点区域',frameCorners+c(10.85,11.05,3.35)+p('m13.25 13.45 2.8 2.8'),filled(r(3.15,3.75,17.7,16.5,3.3),c(10.85,11.05,3.25)+p('m13.25 13.45 2.8 2.8'))),
 'access-hearing-assist':pair('听力辅助',p(ear)+p('M9.5 9.75a2.37 2.37 0 0 1 4.65.6c0 1.2-.9 1.9-1.65 2.55'),filled(p(ear+'c0-.67.84-.9 1.28-.3.37.5.75.65 1.31.65.63 0 1.08-.4 1.14-1.15.12-1.35.65-2.6 2.18-3.9 1.12-1 1.97-1.98 1.97-3.55 0-2.7-1.78-4.25-4.05-4.25-3.05 0-4.55 2.5-3.13 4.95.84 1.43 1.13 2.42 1.13 3.37Z','fill-rule="evenodd"'),p('M9.65 9.65a2.25 2.25 0 0 1 4.35.65c0 1.24-.82 1.94-1.55 2.65'))),
 'access-visual-mode':pair('视觉模式',p(eye)+c(12,12,2.45),filled(p(eye),c(12,12,2.65))),
 'access-cognitive-simplify':pair('简洁显示',r(4,4.2,16,15.6,3.2)+p('M7.65 8.65h8.7m-8.7 3.35h6.75m-6.75 3.35h4.8'),filled(r(4,4.2,16,15.6,3.2),p('M7.65 8.65h8.7m-8.7 3.35h6.75m-6.75 3.35h4.8'))),
 'access-touch-target':pair('扩大触控区',frameCorners+mark('settle',c(12,12,3.45)),filled(r(3.35,3.8,17.3,16.4,3.3),mark('settle',c(12,12,3.6)))),
 'access-keyboard-skip':pair('键盘跳过',r(3.0,5.8,17.9,12.4,3.1)+mark('scroll-x',p('M6.6 12h8.3m-2.3-2.45 2.5 2.45-2.5 2.45m4.75-5.35v5.8')),filled(r(3.0,5.8,17.9,12.4,3.1),mark('scroll-x',p('M6.6 12h8.3m-2.3-2.45 2.5 2.45-2.5 2.45m4.75-5.35v5.8')))),
 'access-reading-guide':pair('阅读辅助线',p('M5.6 4.8h12.8m-12.8 4.3h8.7m-8.7 9.9h12.8')+mark('scroll-y',r(3.2,12.0,17.6,3.35,1.65)),filled(r(3.65,3.45,16.7,17.1,3.4),p('M6.8 7.65h10.4m-10.4 4h7.4m-7.4 5.15h10.4')+mark('scroll-y',p('M6.8 14.45h10.4','stroke-width="1.1"')))),
};
const gitBaseFill=()=>filled(c(6.6,6.45,2.72)+c(6.6,17.55,2.72)+p('M5.68 7.8h1.84v8.35H5.68z'));
const git=(label,body,extra,kind='plain')=>pair(label,gitBasic+body,filled(gitBaseFill().slab,'',extra),kind);
const token=(d)=>change(d,1.75);
const stage=(x,y)=>r(x,y,4.5,4.5,1.4);
const pipelineLines=p('M8.75 6.5h6.65m-8.9 2.2v6.6m2.25 2.2h6.65');
const statusServer=r(3,5,18,14,3.2);
const dev={
 'dev-branch-out':git('新建代码分支',p('M6.6 9.65c.32 3.45 2.5 4 5.05 4h3.0')+mark('confirm',c(17,13.65,2.28)),change('M6.6 9.65c.32 3.45 2.5 4 5.05 4h3.0')+mark('confirm',rounded('M19.67 13.65a2.67 2.67 0 1 1-5.34 0 2.67 2.67 0 1 1 5.34 0Z'))),
 'dev-review-draft':git('草稿合并请求',p('M16.5 15.25v-4.1c0-1.15-.65-1.8-1.8-1.8H12.1m0 0 1.7-1.75m-1.7 1.75 1.7 1.75')+c(16.5,17.8,1.85),token('M16.5 15.2v-4.05c0-1.15-.65-1.8-1.8-1.8H12.1m0 0 1.7-1.75m-1.7 1.75 1.7 1.75')+change('M16.5 17.8h.01',3),'status'),
 'dev-merge-conflict':git('合并冲突',p('M6.6 9.2c1.65 2.3 3.3 2.8 5.45 2.8')+mark('settle',p('m14.65 9.55 4.9 4.9m0-4.9-4.9 4.9')),token('M6.6 9.2c1.65 2.3 3.3 2.8 5.45 2.8')+mark('settle',token('m14.65 9.55 4.9 4.9m0-4.9-4.9 4.9')),'status'),
 'dev-review-approved':git('代码审查通过',p('M6.6 9.25c1.1 1.95 2.8 2.8 5.15 2.8')+mark('confirm',p('m13.75 12 2.1 2.05 3.65-4.1')),token('M6.6 9.25c1.1 1.95 2.8 2.8 5.15 2.8')+mark('confirm',token('m13.75 12 2.1 2.05 3.65-4.1')),'status'),
 'dev-build-pipeline':pair('构建流水线',pipelineLines+stage(4.25,4.25)+stage(15.25,4.25)+stage(4.25,15.25)+stage(15.25,15.25),filled(stage(4.25,4.25)+stage(15.25,4.25)+stage(4.25,15.25)+stage(15.25,15.25),'',change('M8.5 6.5h7.1m-9.1 1.95v7.1m2 1.95h7.1',1.5))),
 'dev-pipeline-passed':pair('流水线通过',stage(3.9,4.25)+stage(3.9,15.2)+p('M6.15 8.85v6.25m2.4 2.35h5.35')+mark('confirm',p('m13.55 7.95 2.25 2.25 4.55-4.6')),filled(stage(3.9,4.25)+stage(3.9,15.2),'',change('M6.15 8.5v7.1m2.1 1.85h5.25',1.7)+mark('confirm',token('m13.55 7.95 2.25 2.25 4.55-4.6'))),'status'),
 'dev-deploy-rollback':pair('部署回滚',r(3.45,11.25,17.1,8.3,2.8)+p('M7.05 15.4h.12m3.1 0h.12')+mark('scroll-x',p('M18.5 8.15V7.65A2.6 2.6 0 0 0 15.85 5H6.6m0 0 2.25-2.2M6.6 5l2.25 2.2')),filled(r(3.45,11.25,17.1,8.3,2.8),p('M7.15 15.4h.02m3.45 0h.02'),mark('scroll-x',token('M18.5 8.15V7.65A2.6 2.6 0 0 0 15.85 5H6.6m0 0 2.25-2.2M6.6 5l2.25 2.2'))),'status'),
 'dev-deploy-promote':pair('环境发布',r(3.45,11.25,17.1,8.3,2.8)+p('M7.05 15.4h.12m3.1 0h.12')+mark('scroll-y',p('M12 11V4.15m-3.45 3.3L12 4l3.45 3.45')),filled(r(3.45,11.25,17.1,8.3,2.8),p('M7.15 15.4h.02m3.45 0h.02'),mark('scroll-y',token('M12 11V4.15m-3.45 3.3L12 4l3.45 3.45')))),
 'dev-feature-flag':pair('功能开关旗标',p('M5.5 20.15V4.5c0-1 .7-1.5 1.75-1.5h10.6c.95 0 1.3.75.72 1.4l-2.15 2.42c-.4.47-.4 1.05 0 1.5l2.15 2.44c.58.65.23 1.38-.72 1.38H5.7')+p('M9.6 17.6h9.55'),filled(p('M4.3 20V5.05a2.6 2.6 0 0 1 2.6-2.6h10.8a1.75 1.75 0 0 1 1.28 3l-1.35 1.5a.85.85 0 0 0 0 1.14l1.35 1.5a1.75 1.75 0 0 1-1.28 3H6.25v7.4a.98.98 0 0 1-1.95 0Z')+r(9.45,16.81,9.9,1.7,.85))),
 'dev-test-suite':pair('测试套件',r(4.15,3.75,15.7,16.5,3.15)+p('M4.6 9h14.8m-11.9-2.65h.1m2.9 0h.1')+mark('confirm',p('m8.6 14.0 2.2 2.2 4.65-4.45')),filled(r(4.15,3.75,15.7,16.5,3.15),p('M5.35 9.0h13.3m-11.15-2.65h.1m2.9 0h.1')+mark('confirm',p('m8.6 14.0 2.2 2.2 4.65-4.45')))),
 'dev-api-public':pair('开放 API',statusServer+p('m8.6 9-3.3 3 3.3 3m6.75-6 3.3 3-3.3 3m-2-6.45-2.7 6.9'),filled(statusServer,p('m8.6 9-3.3 3 3.3 3m6.75-6 3.3 3-3.3 3m-2-6.45-2.7 6.9'))),
 'dev-service-health':pair('服务健康',statusServer+p('M5.75 8.65h.05m2.65 0h.05')+mark('settle',p('M6.25 14h3.0l1.65-2.65 2.1 4.05 1.6-2.3h3.15')),filled(statusServer,p('M5.75 8.65h.05m2.65 0h.05')+mark('settle',p('M6.25 14h3.0l1.65-2.65 2.1 4.05 1.6-2.3h3.15')))),
};
const blocks=(rs)=>rs.map(a=>r(...a)).join('');
const series=(d)=>mark('confirm',p(d));
const trendAxis=p('M4 5v12.6a2.2 2.2 0 0 0 2.2 2.2h14');
const funnelSlab=p('M4.5 4.5h15c1.4 0 2.05 1.37 1.15 2.45l-4.68 5.5a2.4 2.4 0 0 0-.57 1.57v3.45c0 .65-.33 1.18-.89 1.46l-3.25 1.65c-.8.4-1.7-.15-1.7-1.05v-5.51c0-.6-.2-1.12-.59-1.57L3.3 6.97C2.43 5.94 3.09 4.5 4.5 4.5Z');
const treemapCuts=p('M11.15 4.5v14.9m.2-8.9h9.4m-4.4.2v8.7');
const stats={
 'dashboard-gantt-lanes':pair('甘特时间轴',chartAxes+blocks([[6.5,5.15,7,2.6,1.1],[10.95,9.85,8.95,2.6,1.1],[14.1,14.55,5.8,2.6,1.1]]),filled(blocks([[6.5,5.05,7.25,2.75,1.35],[10.95,9.75,8.95,2.75,1.35],[14.1,14.45,5.8,2.75,1.35]]),'',token('M3.5 4.2v13.55c0 1.47.88 2.05 2.2 2.05H21'))),
 'dashboard-treemap':pair('矩形树图',r(3.15,4,17.7,16,2.8)+treemapCuts,filled(r(3.15,4,17.7,16,2.8),treemapCuts)),
 'dashboard-sankey-flow':pair('桑基流向',r(3,4.5,4.8,5,1.65)+r(3,14.75,4.8,5,1.65)+r(16.2,8.4,4.8,7.2,1.65)+mark('confirm',p('M7.8 7c4.1 0 3.7 3.2 8.45 3.2m-8.45 7.05c4.1 0 3.7-3.45 8.45-3.45')),filled(r(3,4.5,4.8,5,1.65)+r(3,14.75,4.8,5,1.65)+r(16.2,8.4,4.8,7.2,1.65),'',mark('confirm',change('M7.65 7c4.1 0 3.7 3.2 8.7 3.2m-8.7 7.05c4.1 0 3.7-3.45 8.7-3.45',2.35)))),
 'dashboard-conversion-funnel':pair('转化漏斗',funnelSlab+p('M6.55 8.8h10.9m-7.0 4.15h4.65'),filled(funnelSlab,p('M6.55 8.8h10.9m-7.0 4.15h4.65','stroke-width="1.25"'))),
 'dashboard-waterfall':pair('瀑布图',chartAxes+blocks([[6.1,10,3.55,6.85,1.15],[10.75,5.9,3.55,6,1.15],[15.4,9.15,3.55,6.0,1.15]]),filled(blocks([[6.1,10,3.55,6.85,1.25],[10.75,5.9,3.55,6,1.25],[15.4,9.15,3.55,6.0,1.25]]),'',token('M3.5 4.2v13.55c0 1.47.88 2.05 2.2 2.05H21'))),
 'dashboard-kpi-target':pair('指标达标盘',p('M4.25 16.4a8 8 0 1 1 15.5 0m-4.3 2.1H8.55')+mark('confirm',p('m12 15.7 4.05-4.1')+c(12,15.7,1.2)),filled(p('M3.05 15.8a8.95 8.95 0 0 1 17.9 0 3.2 3.2 0 0 1-3.25 3.25H6.3a3.2 3.2 0 0 1-3.25-3.25Z'),mark('confirm',p('m12 15.7 4.05-4.1')+c(12,15.7,1.2)))),
 'dashboard-heatmap':pair('热力矩阵',blocks([[3.5,4.1,4,4,1.1],[10,4.1,4,4,1.1],[16.5,4.1,4,4,1.1],[3.5,10,4,4,1.1],[10,10,4,4,1.1],[16.5,10,4,4,1.1],[3.5,15.9,4,4,1.1],[10,15.9,4,4,1.1],[16.5,15.9,4,4,1.1]])+rounded('M10 10h4v4h-4zM16.5 4.1h4v4h-4z'),filled(blocks([[3.65,4.1,3.7,3.7,1.15],[10.15,4.1,3.7,3.7,1.15],[16.15,3.6,4.7,4.7,1.25],[3.65,10.15,3.7,3.7,1.15],[9.65,9.65,4.7,4.7,1.25],[16.65,10.15,3.7,3.7,1.15],[3.65,16.05,3.7,3.7,1.15],[10.15,16.05,3.7,3.7,1.15],[16.65,16.05,3.7,3.7,1.15]]))),
 'dashboard-benchmark':pair('基准对比',chartAxes+blocks([[7,9.35,4,7.1,1.35],[13.1,7,4,9.45,1.35]])+series('M6.45 12.6h12.8'),filled(blocks([[7,9.35,4,7.1,1.35],[13.1,7,4,9.45,1.35]]),series('M6.45 12.6h12.8'),token('M3.5 4.2v13.55c0 1.47.88 2.05 2.2 2.05H21')+token('M18.8 12.6h1.45'))),
 'dashboard-scenario-forecast':pair('趋势预测',trendAxis+series('m6.55 15.6 4.55-4.15 3.08 1.8')+p('m15.65 11.35 1.4-1.55m1.55-1.6 1.4-1.55'),filled(r(3.3,3.85,17.4,16.3,3.2),series('m6.55 15.6 4.55-4.15 3.08 1.8')+p('m15.65 11.35 1.4-1.55m1.55-1.6 1.1-1.15'))),
 'dashboard-metric-compare':pair('多指标对比',chartAxes+p('M6.8 14.1 11 8.75l3.55 2.25 4.85-5.3m-12.6 11 4.2-2.45 3.55 1.25 4.85-2.65'),filled(r(3.3,3.85,17.4,16.3,3.2),p('M6.45 13.8 10.85 8.25l3.65 2.45 3.75-3.55m-11.55 9.3 4.25-2.35 3.55 1.2 3.75-2'))),
 'dashboard-milestone':pair('里程碑时间线',p('M4 17.8h16m-12.7 0v-5.5m9.4 5.5v-5.5')+mark('confirm',p('M12 16.95V5.25q0-.65.65-.65h4.6q.7 0 .7.67v3.1q0 .73-.7.73H12')),filled(r(3.35,17,17.3,1.85,.9)+r(6.3,12,1.85,5.8,.9)+r(15.75,12,1.85,5.8,.9)+mark('confirm',r(11.05,4.05,1.85,13.7,.9)+r(12.1,4.05,6.15,5.2,1.35)))),
 'dashboard-cohort-grid':pair('同期群留存',blocks([[4,4.5,4,3.6,1.15],[10,4.5,4,3.6,1.15],[16,4.5,4,3.6,1.15],[4,10.1,4,3.6,1.15],[10,10.1,4,3.6,1.15],[4,15.7,4,3.6,1.15]])+p('M11 17.5h1.8m4.3-5.6h1.8'),filled(blocks([[4,4.5,4,3.6,1.15],[10,4.5,4,3.6,1.15],[16,4.5,4,3.6,1.15],[4,10.1,4,3.6,1.15],[10,10.1,4,3.6,1.15],[4,15.7,4,3.6,1.15],[11,16.7,2,1.6,.75],[17,11.1,2,1.6,.75]]))),
};
export const workflowGroups=Object.freeze([
 {id:'tables',en:'Tables & Data',zh:'表格与数据',bases:[],plainBases:[],actions:[]},
 {id:'accessibility',en:'Accessibility',zh:'无障碍',bases:[],plainBases:[],actions:[]},
]);
const graphics={tables:tbl,accessibility,it:dev,business:stats};
const lineStart='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">';
const solidStart='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">';
function solidBody(group,slug,{slab,cut,more}){
 if(!cut)return slab+more;
 const id='wxw-'+group+'-'+slug;
 return '<mask id="'+id+'" x="0" y="0" width="24" height="24" maskUnits="userSpaceOnUse" mask-type="luminance"><rect width="24" height="24" fill="white"/><g fill="none" stroke="black" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+cut+'</g></mask><g mask="url(#'+id+')">'+slab+'</g>'+more;
}
export function withWorkflowVariants(byGroup){
 const all={...byGroup};
 for(const [group,items] of Object.entries(graphics)){
  const fresh=[];
  for(const [slug,[title,line,solid,kind]] of Object.entries(items)){
   fresh.push([slug,title,'line',kind,lineStart+line+'</svg>']);
   fresh.push([slug+'-solid',title,'solid',kind,solidStart+solidBody(group,slug,solid)+'</svg>']);
  }
  all[group]=[...(all[group]??[]),...fresh];
 }
 return all;
}

export const workflowAliases=Object.freeze({
 'grid-freeze-row':['freeze row','冻结首行','固定表头','锁定行'], 'grid-freeze-column':['freeze column','冻结首列','冻结列','固定列','锁定列'], 'grid-freeze-cross':['freeze row column','冻结行和列','冻结窗格'],
 'grid-merge-cells':['merge cells','合并格'], 'grid-split-cell':['split cells','拆分格'], 'grid-pivot-matrix':['pivot table','透视表'], 'grid-cell-trend':['sparkline','迷你图','单元格趋势图'], 'grid-conditional-format':['conditional formatting','条件着色'],
 'access-keyboard-nav':['keyboard navigation','键盘操作'], 'access-focus-visible':['focus visible','焦点指示'], 'access-captioning':['closed captions','辅助字幕','CC'], 'access-reduced-motion':['prefers reduced motion','降低动画','关闭动画'], 'access-contrast':['high contrast'], 'access-hearing-assist':['声音辅助','听力'],
 'dev-review-draft':['draft pull request','draft PR','PR 草稿'], 'dev-merge-conflict':['git conflict','代码冲突'], 'dev-deploy-rollback':['rollback','版本回退','一键回滚'], 'dev-release':['release'], 'dev-build-pipeline':['CI CD','持续集成','持续交付'],
 'dashboard-gantt-lanes':['gantt chart','甘特图'], 'dashboard-treemap':['treemap','矩形树图'], 'dashboard-conversion-funnel':['conversion funnel','转化漏斗图'], 'dashboard-sankey-flow':['sankey diagram','桑基图']
});
export const workflowCount=Object.values(graphics).reduce((n,g)=>n+2*Object.keys(g).length,0);
