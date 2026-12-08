/* Interface controls and navigation. Each moving part keeps its own anchor for sound. */
(() => {
  const { M, SPEC, group, rect, disk, rod, ink, tube, shift, rotate, scale, track, slide, tilt, pulse, illustration } = KI.h;
  const icons = [];
  function control(n, t, h, art, motion, snd, options = {}) {
    icons.push(illustration({ n, t, cat: 'Interface', h, art, motion, snd, ...options }));
  }

  const plus = 'M32 12v40M12 32h40';
  control('plus', 'add new create positive insert', 153, group('cross', tube(plus, 12)),
    [track('cross', { 12: rotate(-8), 34: rotate(6) + ' ' + scale(1.14), 54: rotate(-3), 74: scale(1.02) })],
    [['.cross@12', 'tap', 1800, .3], ['.cross@34', 'pop', 660, .75]]);
  control('minus', 'remove decrease subtract negative less', 18, group('bar', rect(7, 25, 50, 14, 7)),
    [track('bar', { 12: scale(1.07,.94), 38: scale(.62,1.12), 62: scale(1.06,.97), 80: scale(.98) })],
    [['.bar@12','click',.45,.9], ['.bar@38','thud',145,.55]]);
  control('close', 'x cancel dismiss remove clear exit', 22,
    group('cross', tube('M17 17l30 30M47 17 17 47', 11)),
    [track('cross', { 12: rotate(-7), 38: rotate(24) + ' ' + scale(.78), 62: rotate(-5), 80: rotate(2) })],
    [['.cross@12','click',.5,1.1], ['.cross@38','wood',760,.55]]);

  control('menu', 'hamburger navigation sidebar options three bars', 261,
    group('top', rect(9,12,46,8,4)) + group('middle', rect(9,28,46,8,4)) + group('bottom', rect(9,44,46,8,4)),
    [slide('top',4,3), track('middle',{12:scale(1.04,1),38:scale(.56,1),68:scale(1.06,1)}), slide('bottom',-4,-3)],
    [['.top@12','click',.5,.8], ['.middle@38','wood',840,.6], ['.bottom@78','tap',2200,.35]]);
  control('more-horizontal', 'ellipsis overflow options three dots context menu', 297,
    group('one',disk(12,33,7)) + group('two',disk(32,33,7)) + group('three',disk(52,33,7)),
    [track('one',{12:scale(1.1,.85),28:shift(0,-8),46:scale(1.1,.9)}), track('two',{24:scale(1.1,.85),40:shift(0,-8),58:scale(1.1,.9)}),
      track('three',{36:scale(1.1,.85),52:shift(0,-8),70:scale(1.1,.9)})],
    [['.one@46','pop',450,.6], ['.two@58','pop',580,.55], ['.three@70','pop',740,.5]]);
  control('filter', 'funnel narrow results search refine', 196,
    group('funnel', M('M8 13Q7 10 11 10h42q4 0 2 4L38 35v12l-11 7V35Z') + rect(8,9,48,7,3.5,'c')) +
      group('drop', disk(32,53,3,'d')),
    [tilt('funnel',-8,[32,35]), slide('drop',0,5)],
    [['.funnel@12','clink',2800,.4], ['.drop@38','bubble',620,.7]], {h2:173});
  control('sliders', 'adjust preferences equalizer tuning controls settings', 240,
    rect(8,12,48,8,4,'k') + rect(8,28,48,8,4,'k') + rect(8,44,48,8,4,'k') +
    group('high',disk(20,16,7)) + group('mid',disk(43,32,7,'c')) + group('low',disk(25,48,7)),
    [slide('high',18,0), slide('mid',-15,0), track('low',{22:shift(-2,0),48:shift(11,0),78:shift(-1,0)})],
    [['.high@12','click',.45,1], ['.mid@38','click',.7,.9], ['.mid@38','wood',920,.36], ['.low@48','tap',2600,.5]], {h2:320});

  const eyeBody = M('M5 32Q16 13 32 13t27 19Q48 51 32 51T5 32Z','w');
  const iris = disk(32,32,13) + disk(32,32,6,'q') + SPEC(28,27,2.8,2,-32,.95);
  control('eye', 'show view visibility preview watch visible', 212,
    group('lid',eyeBody + group('iris',iris)),
    [slide('iris',5,-1), track('lid',{12:scale(1,1.04),54:scale(1,1),64:scale(1,.09),76:scale(1,1.04)})],
    [['.iris@38','tap',2200,.35], ['.lid@64','paper',.1,.65]]);
  control('eye-off', 'hide hidden invisible password privacy visibility off', 276,
    eyeBody + group('iris',iris) + group('slash',rod(11,10,53,53,3.8,'d')),
    [track('iris',{16:scale(1.04),40:scale(.58),70:scale(.88)}), tilt('slash',-14,[32,32])],
    [['.slash@12','air',.12,800,2100,.4], ['.iris@40','click',.65,.8], ['.iris@40','thud',145,.25]]);
  control('info', 'information details about notice status', 243,
    disk(32,32,24) + group('stem',rect(29,28,6,16,3,'w')) + group('dot',disk(32,20,3.8,'w')),
    [slide('dot',0,-5), pulse('stem',1.08)], [['.dot@12','tap',1700,.4], ['.dot@38','pop',620,.65]]);
  control('help-circle', 'help support question mark faq assistance', 303,
    disk(32,32,24) + group('hook',ink('M24 24c0-10 19-11 19 0 0 7-11 7-11 15',5,'#fff')) + group('dot',disk(32,46,3,'w')),
    [tilt('hook',-13,[32,38]), slide('dot',0,3)], [['.hook@12','tap',1900,.45], ['.dot@38','pop',570,.65]]);
  control('alert-triangle', 'warning error caution danger attention exclamation', 77,
    group('sign',M('M27 10q5-8 10 0l21 36q3 7-5 8H11q-8-1-5-8Z') +
      group('mark',rod(32,23,32,36,2.8,'q') + disk(32,44,3,'q'))),
    [tilt('sign',-9,[32,52]), track('mark',{18:shift(0,1),42:shift(0,-4),62:shift(0,1)})],
    [['.sign@12','tap',1450,.4], ['.mark@42','thud',165,.65]]);
  const dial = disk(32,32,24) + disk(32,32,19,'p') + ink('M32 15v3M49 32h-3M32 49v-3M15 32h3',2,'#8e8177');
  control('clock', 'time schedule hours recent watch', 207, dial +
    rod(32,32,24,28,2.8,'q') + group('minute',rod(32,32,36,19,2,'d')) + disk(32,32,2.7,'mr'),
    [track('minute',{12:rotate(-9),40:rotate(88),52:rotate(84),72:rotate(44),88:rotate(-3)},[32,32])],
    [['.minute@12','click',.4,1.35], ['.minute@40','click',.7,1], ['.minute@40','wood',1050,.33], ['.minute@88','tap',2200,.4]]);
  control('bookmark','save favorite reading list ribbon marker', 12,
    group('ribbon',M('M17 11q0-4 4-4h23q4 0 4 4v43q0 3-3 1L32 44 19 55q-2 2-2-1Z') +
      ink('M23 15h18',2.3,'#fff9')),
    [track('ribbon',{12:shift(0,-2),36:shift(0,6)+' '+scale(.96,1.08),55:shift(0,-2),72:shift(0,1)},[32,10])],
    [['.ribbon@12','paper',.15,.55], ['.ribbon@36','tap',1650,.7]]);
  const linkLeft = tube('M29 38l-6 6c-9 9-22-4-13-13l10-10c5-5 11-5 15-1',7);
  const linkRight = tube('M35 26l6-6c9-9 22 4 13 13L44 43c-5 5-11 5-15 1',7);
  control('link', 'url hyperlink chain attach connected website', 202, group('left',linkLeft) + group('right',linkRight),
    [slide('left',-4,4),slide('right',4,-4)], [['.left@12','clink',3000,.45], ['.right@38','clink',3700,.75], ['.left@78','tap',2000,.3]]);
  const jamb = M('M29 9h22q5 0 5 5v36q0 5-5 5H29v-5h20V15H29z','m');
  for (const [n, tags, dx, path] of [
    ['log-in','login sign in signin enter account authentication',9,'M8 32h31M29 22l11 10-11 10'],
    ['log-out','logout sign out signout exit leave account',-8,'M40 32H9M20 22 9 32l11 10']]) {
    control(n,tags, n === 'log-in' ? 160 : 24,jamb + group('arrow',tube(path,6)),
      [slide('arrow',dx,0)], [['.arrow@12','air',.15,600,2000,.4], ['.arrow@38','click',.75,1], ['.arrow@38','wood',650,.37]]);
  }
  control('shield-check','verified secure security protect trusted safe permission',157,
    group('shield',M('M32 5q12 8 23 9v16q0 16-23 28Q9 46 9 30V14Q21 13 32 5Z') +
      group('tick',ink('M21 31l8 8 15-17',5,'#fff'))),
    [pulse('tick',1.23),track('shield',{12:scale(1.04,.97),38:shift(0,-3),62:scale(1.04,.96)})],
    [['.shield@12','thud',110,.4], ['.tick@34','click',.8,1.2]]);
  const listRows = [16,32,48].map((y,i)=> group(['first','second','third'][i],disk(12,y,3.7,'c') + rect(21,y-3,33-i*3,6,3))).join('');
  control('list','bulleted list rows outline tasks checklist',244,listRows,
    [slide('first',4,0),slide('second',-4,0),track('third',{30:shift(-1,0),52:shift(4,0),80:shift(-1,0)})],
    [['.first@12','wood',640,.45], ['.second@38','wood',800,.65], ['.third@52','wood',980,.5]],{h2:180});
  control('grid','apps tiles dashboard grid view layout modules',273,
    group('left',rect(8,8,21,21,6) + rect(8,35,21,21,6,'c')) + group('right',rect(35,8,21,21,6,'c') + rect(35,35,21,21,6)),
    [slide('left',0,4),slide('right',0,-4)], [['.left@12','click',.55,1], ['.right@38','pop',720,.6]],{h2:239});
  control('cursor-click','pointer mouse cursor select press click',245,
    group('rays',ink('M10 9 7 6M20 9l1-5M8 20l-5 1',2.6,'#e6a441')) +
    group('pointer',M('M14 15q-1-3 2-2l34 23q2 2-1 3l-14 1 7 11-6 4-8-13-8 8q-2 2-2-1Z')),
    [track('pointer',{12:shift(2,2),35:shift(-4,-4)+' '+scale(.92),54:shift(1,1),74:scale(1.02)}),pulse('rays',1.2)],
    [['.pointer@35','click',.85,1.2], ['.pointer@54','click',.48,.9]]);
  control('history','recent activity restore version clock history past',258,
    disk(34,33,18,'p') + rod(34,33,34,21,2,'q') + rod(34,33,42,36,2,'q') +
    group('rim',tube('M11 26a23 23 0 1 1 2 21M8 17l2 12 12-3',5.5)),
    [tilt('rim',-38,[33,32])], [['.rim@12','click',.45,1.1], ['.rim@36','sweep',1046.5,523.25,.55,.17]]);
  control('timer','stopwatch countdown duration speed time tracking',18,
    group('button',rect(25,4,14,8,3,'m')) + disk(32,35,22) + disk(32,35,16,'p') +
    group('hand',rod(32,35,37,23,2,'d')) + disk(32,35,2.5,'q'),
    [slide('button',0,3),track('hand',{12:rotate(-7),48:rotate(150),66:rotate(144),88:rotate(-4)},[32,35])],
    [['.button@38','click',.75,.95], ['.hand@48','clink',2900,.5], ['.hand@88','tap',2250,.35]]);
  control('scan','scanner scan code focus capture reader',183,
    tube('M9 23V12q0-3 3-3h11M41 9h11q3 0 3 3v11M55 41v11q0 3-3 3H41M23 55H12q-3 0-3-3V41',4.5) +
    group('beam',rect(13,30,38,5,2.5,'c')),
    [track('beam',{12:shift(0,-3),32:shift(0,-14),60:shift(0,15),81:shift(0,-2)})],
    [['.beam@32','sweep',523.25,1046.5,.5,.22], ['.beam@60','beep',1318.5,.7,.075]],{h2:24});
  for(const [n,t,sign] of [['zoom-in','enlarge magnify zoom in increase scale',1],['zoom-out','shrink magnify zoom out decrease scale',-1]]) {
    const glass = disk(27,27,19) + disk(27,27,14,'w') + ink('M19 27h16',3.5,'#305b74') + (sign>0?ink('M27 19v16',3.5,'#305b74'):'');
    control(n,t,205,group('lens',rod(40,40,53,54,5,'q') + glass),
      [track('lens',{12:scale(1-sign*.05),40:scale(1+sign*.17),65:scale(1-sign*.03)},[32,32])],
      [['.lens@12','click',.55,1], ['.lens@40','sweep',sign>0?659.25:1046.5,sign>0?1046.5:659.25,.55,.15]]);
  }

  const direction = (n,t,h,path,dx,dy) => control(n,t,h,group('head',tube(path,7.5)),
    [slide('head',dx,dy)], [['.head@12','air',.15,500,2600,.4], ['.head@12','sweep', dx<0||dy>0?880:523.25, dx<0||dy>0?523.25:880,.56,.22], ['.head@38','tap',dx?2200:1700,.65]],{cat:'Arrows'});
  direction('arrow-right','forward next continue east',74,'M9 32h44M36 15l18 17-18 17',5,0);
  direction('arrow-down','south below down descend',234,'M32 9v44M15 36l17 18 17-18',0,5);
  direction('chevron-left','previous back carousel pagination west',259,'M40 12 20 32l20 20',-6,0);
  direction('chevron-right','next forward carousel pagination east',259,'M24 12l20 20-20 20',6,0);
  direction('chevron-up','collapse dropdown accordion up caret',186,'M12 41l20-20 20 20',0,-5);
  direction('chevron-down','expand dropdown accordion down caret',186,'M12 23l20 20 20-20',0,5);
  direction('corner-down-left','return enter keyboard line break turn',236,'M51 14v16q0 7-7 7H13M24 25 12 37l12 12',-4,2);
  control('collapse','minimize shrink fullscreen exit inward arrows',286,
    group('nw',tube('M9 9l16 16M13 25h12V13',5.5)) + group('se',tube('M55 55 39 39m0 12V39h12',5.5)),
    [slide('nw',5,5),slide('se',-5,-5)], [['.nw@12','air',.14,1700,600,.45], ['.se@38','thud',155,.65]],{cat:'Arrows'});
  KI.add(icons);
})();
