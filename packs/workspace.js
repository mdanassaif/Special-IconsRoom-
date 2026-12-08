/* Document actions, devices and developer tools. */
(() => {
  const { M, SPEC, group, rect, disk, rod, ink, tube, shift, rotate, scale, track, slide, tilt, pulse, illustration } = KI.h;
  const icons = [];
  const add = (cat) => (n,t,h,art,motion,snd,options={}) =>
    icons.push(illustration({n,t,cat,h,art,motion,snd,...options}));
  const file = add('Files'), tech = add('Tech');
  const page = M('M16 6h22l12 12v35q0 3-4 3H17q-4 0-4-4V10q0-4 3-4Z','p') +
    M('M37 6v10q0 3 3 3h10Z','pd');
  const type = ink('M21 24h13M21 31h21M21 38h15',2.4,'#a6aba9');

  file('copy','duplicate documents clipboard copy text clone',236,
    group('back',rect(8,9,34,38,5)) + group('front',rect(20,18,35,38,5,'p') + ink('M27 29h20M27 36h17M27 43h12',2.4,'#9aaabd')),
    [slide('front',4,3),slide('back',-3,-2)],
    [['.back@12','paper',.12,.45],['.front@38','paper',.2,.8],['.front@78','tap',2200,.45]]);
  const loop = (x,y) => disk(x,y,8.5) + disk(x,y,4.2,'q');
  file('cut','scissors cut trim snip clipboard',15,
    group('upper',M('M14 44 46 9q3-3 3 1L30 38l-11 11Z','m') + loop(15,48)) +
    group('lower',M('M44 47 17 12q-2-5 2-2l22 23 9 11Z','m') + loop(47,47)) + disk(31,32,2.8,'mr'),
    [tilt('upper',-27,[31,32]),tilt('lower',27,[31,32])],
    [['.upper@12','clink',2900,.35],['.lower@36','click',.85,1.3],['.upper@74','clink',3600,.4]]);
  file('paste','clipboard paste insert text',80,
    rect(11,10,37,44,6,'o') + rect(21,7,17,9,3,'m') +
    group('sheet',rect(20,20,34,35,4,'p') + ink('M26 30h20M26 37h16M26 44h11',2.6,'#a69b8f')),
    [track('sheet',{12:shift(1,-3),34:shift(3,-8)+' '+rotate(5),58:shift(0,1),74:rotate(-2)},[26,25])],
    [['.sheet@12','paper',.18,.5],['.sheet@58','wood',580,.7]]);
  file('edit','write compose pencil modify edit square rename',240,
    rect(8,20,35,35,7,'p') + ink('M15 47h20',2,'#9cb3bd') +
    group('nib',M('M20 43l3-11L44 9q3-3 6 0l4 4q3 3 0 6L31 41Z') + M('M20 43l3-11 8 9Z','o') + M('M20 43l1.3-5 3.6 3.6Z','q') + ink('M41 14l9 9',3,'#e8ecf5')),
    [track('nib',{12:shift(-2,0),30:shift(-6,0)+' '+rotate(-5),54:shift(3,2),74:shift(5,-3)})],
    [['.nib@30','wood',850,.6],['.nib@54','paper',.18,.6],['.nib@74','tap',1800,.35]]);
  file('save','floppy disk save changes storage backup',267,
    M('M12 8h34l9 9v35q0 4-4 4H12q-4 0-4-4V12q0-4 4-4Z') + rect(16,34,30,20,3,'p') +
    ink('M21 41h20M21 47h16',2,'#a7aeb5') + group('slider',rect(18,8,25,16,2,'m') + rect(32,9,6,11,1,'q')),
    [track('slider',{12:shift(-1,0),32:shift(5,0),58:shift(5,0),80:shift(-.6,0)})],
    [['.slider@12','tap',1700,.4],['.slider@32','click',.8,.9],['.slider@80','click',.48,1.2]]);
  file('file-plus','new file create document add attachment',154,
    page + group('badge',disk(45,43,13) + ink('M38 43h14M45 36v14',3.5,'white')),
    [pulse('badge',1.22)], [['.badge@12','paper',.14,.5],['.badge@34','pop',650,.75]]);
  file('folder-open','browse directory open files projects',80,
    M('M6 18q0-4 4-4h13l5 5h23q4 0 4 4v25H6Z','d') +
    group('sheet',rect(14,20,34,25,3,'p') + ink('M20 25h15',2,'#bdad9d')) +
    group('flap',M('M10 29h45q3 0 2 4l-6 18q-1 3-5 3H12q-3 0-4-4L5 33q-1-4 5-4Z')),
    [track('flap',{12:scale(1,1.05),38:scale(1.05,.55),62:scale(1.04,.65),84:scale(1,1.02)},[30,52]),slide('sheet',1,-6)],
    [['.flap@12','wood',540,.38],['.sheet@38','paper',.22,.7],['.flap@84','tap',1750,.5]]);
  file('file-search','find document search file inspect lookup',214,
    page + type + group('lens',rod(44,42,54,53,3.8,'q') + disk(39,36,12) + disk(39,36,8,'w') + SPEC(36,33,3,1.2,-35)),
    [track('lens',{12:shift(2,0),36:shift(-8,-6),58:shift(-8,1),80:shift(1,1)})],
    [['.lens@12','tap',1850,.4],['.lens@36','paper',.18,.55],['.lens@58','tap',2600,.65]]);
  const teeth = [16,21,26,31,36,41].map((y,i)=>rect(i%2?30:26,y,6,3,1,'m')).join('');
  file('archive-zip','zip file compressed folder compress unzip archive',75,
    page + teeth + group('pull',rect(24,22,13,8,3) + rect(27,27,7,10,3,'m')),
    [slide('pull',0,12)], [['.pull@12','clink',3200,.45],['.pull@38','static',.12,.7],['.pull@78','click',.55,1]]);
  file('spreadsheet','table grid excel csv sheet rows columns data',151,
    rect(7,11,50,42,5,'p') + rect(8,11,48,10,3) +
    ink('M21 22v27M37 22v27M11 31h42M11 40h42',2.4,'#b2beb6') +
    group('cell',rect(23,32,12,7,1.5,'d')),
    [track('cell',{12:scale(.9),32:shift(0,-9),57:shift(16,-9),80:shift(16,0)})],
    [['.cell@32','click',.5,1.1],['.cell@57','click',.7,1.25],['.cell@57','wood',770,.32],['.cell@80','tap',2050,.45]]);
  file('upload','upload file import send up tray transfer',212,
    M('M7 38h7v8q0 2 2 2h32q2 0 2-2v-8h7v11q0 6-6 6H13q-6 0-6-6Z','m') +
    group('arrow',tube('M32 40V12M20 24l12-13 12 13',7)),
    [slide('arrow',0,-6)], [['.arrow@12','tap',1450,.45],['.arrow@38','sweep',523.25,1318.5,.65,.2]]);
  const cloud = M('M16 41C1 40 4 22 17 22 20 5 44 5 47 21c15-2 18 18 4 20Z','w');
  file('cloud-download','offline cloud download sync backup retrieve',237,
    cloud + group('arrow',tube('M32 31v20M24 43l8 9 8-9',5.5)),
    [slide('arrow',0,5)], [['.arrow@12','air',.18,2200,800,.5],['.arrow@38','thud',145,.65]]);
  file('file-pdf','pdf document portable printable reading export',20,
    page + group('label',rect(6,31,47,18,4) + ink('M14 44v-9h4q5 0 4 3 0 3-4 3h-4M27 44v-9h3q6 0 6 4.5T30 44ZM41 44v-9h7m-7 4h5',2,'#fff')),
    [track('label',{12:shift(-1,0),38:shift(3,-2)+' '+rotate(-4),67:rotate(1)})],
    [['.label@12','paper',.14,.55],['.label@38','wood',650,.65]]);

  const screen = (x,y,w,h) => rect(x,y,w,h,4,'q') + rect(x+3,y+3,w-6,h-6,2.5);
  const shine = (x,y) => SPEC(x,y,5,1.4,-24,.75);
  tech('wifi','wireless internet network signal connection',218,
    group('outer',tube('M6 22q26-23 52 0',5.5)) + group('inner',tube('M15 33q17-16 34 0',5.5)) +
    tube('M24 42q8-8 16 0',5) + group('point',disk(32,51,4)),
    [pulse('point',1.18),track('inner',{20:scale(.96),44:shift(0,-2)+' '+scale(1.08),70:scale(.99)}),
      track('outer',{32:scale(.98),56:shift(0,-3)+' '+scale(1.06),78:scale(.99)})],
    [['.point@34','beep',659.25,.45,.06],['.inner@44','beep',880,.65,.06],['.outer@56','beep',1174.66,.4,.07]]);
  tech('bluetooth','wireless pairing bluetooth device headset connect',252,
    group('rune',tube('M18 19l27 25-13 10V9l13 12-27 25',5.7)),
    [track('rune',{12:rotate(-5),34:rotate(6)+' '+scale(1.08),54:rotate(-3),74:rotate(1)})],
    [['.rune@12','beep',783.99,.45,.08],['.rune@34','beep',1174.66,.7,.09]]);
  tech('monitor','desktop display computer screen workspace',225,
    rect(29,43,6,10,2,'m') + rect(19,52,26,4,2,'m') + group('display',screen(5,10,54,35) + shine(16,18)),
    [tilt('display',-7,[32,43])], [['.display@12','click',.45,.9],['.display@36','beep',783.99,.65,.08]]);
  tech('laptop','notebook computer portable device mac pc',265,
    group('lid',screen(10,10,44,31) + shine(20,18)) +
    M('M10 40h44l6 10q0 3-4 3H8q-4 0-4-3Z','m') + M('M26 44h12l2 4H24Z','k'),
    [track('lid',{12:scale(1,1.03),42:scale(1,.30),56:scale(1,.38),78:scale(1,1.04)},[32,40])],
    [['.lid@12','click',.4,.8],['.lid@42','thud',165,.7],['.lid@78','click',.45,1]]);
  tech('smartphone','mobile phone device app cellphone vibrate',198,
    group('phone',rect(17,5,30,52,6,'q') + rect(20,9,24,43,3) + rect(27,10,10,3,1.5,'q') +
      rect(27,47,10,2,1,'w') + shine(25,20)),
    [track('phone',{12:rotate(-2),22:rotate(7),31:rotate(-7),40:rotate(6),50:rotate(-4),62:rotate(2),76:rotate(-1)})],
    [['.phone@12','rumble',.26,.7],['.phone@40','rumble',.16,.5],['.phone@62','tap',1700,.4]]);
  const keys = [20,30].map(y=>[13,21,29,37,45].map(x=>rect(x,y,6,6,1.4,'p')).join('')).join('');
  tech('keyboard','typing input keys shortcut desktop',248,
    rect(4,14,56,37,6,'q') + keys + group('space',rect(17,40,29,5,2)),
    [track('space',{12:shift(0,-1),26:shift(0,2)+' '+scale(1,.65),40:shift(0,0),59:shift(0,2)+' '+scale(1,.6),72:shift(0,-.5)})],
    [['.space@26','click',.75,.85],['.space@40','tap',2400,.35],['.space@59','click',.65,1]]);
  tech('mouse','computer mouse scroll wheel pointer peripheral',235,
    group('shell',M('M14 29C14-1 50-1 50 29v9c0 25-36 25-36 0Z','w') + ink('M32 9v12',1.5,'#a2acbb') +
      group('wheel',rect(28,16,8,15,3.5) + ink('M30 21h4M30 25h4',1.2,'#fff'))),
    [slide('wheel',0,3),track('shell',{12:rotate(-2),42:scale(1.03,.95),68:scale(.99,1.02)},[32,54])],
    [['.wheel@12','tap',2400,.4],['.wheel@38','click',.8,1.1],['.shell@68','tap',1800,.4]]);
  tech('code','code source developer brackets programming embed',197,
    group('left',tube('M18 20 6 32l12 12',5)) + group('slash',tube('M38 13 26 51',5)) +
    group('right',tube('M46 20l12 12-12 12',5)),
    [slide('left',-3,0),tilt('slash',-12,[32,32]),slide('right',3,0)],
    [['.left@12','click',.5,1.2],['.slash@36','click',.7,.9],['.slash@36','wood',700,.37],['.right@78','tap',2800,.4]]);
  tech('terminal','command line shell console prompt cli coding',150,
    rect(5,10,54,44,6,'q') + rect(7,11,50,8,3,'m') + ink('M13 14h1m4 0h1',2.5,'#526575') +
    group('prompt',tube('M14 28l8 7-8 7',3.5)) + group('cursor',rect(28,40,13,4,1)),
    [slide('prompt',3,0),track('cursor',{12:scale(1,1),34:scale(.15,1),56:scale(1,1),74:scale(.48,1)})],
    [['.prompt@12','click',.45,1],['.cursor@34','click',.7,1.2],['.cursor@34','wood',820,.35],['.cursor@74','tap',2500,.45]]);
  const tier = (y,material) => M('M11 '+y+'c0-9 42-9 42 0v8c0 10-42 10-42 0Z',material) +
    ink('M15 '+(y+2)+'q17 7 34 0',1.5,'#ffffffa8');
  tech('database','database storage sql data records stack',206,
    tier(40,'d') + group('middle',tier(28,'b')) + group('top',tier(16,'b') + SPEC(23,13,6,1.5,-8)),
    [slide('top',0,-6),slide('middle',0,-2)], [['.top@12','click',.5,.85],['.top@38','sweep',523.25,880,.55,.15],['.middle@78','thud',145,.5]]);
  tech('plug','connect cable power supply adapter socket',75,
    ink('M32 38v8q0 9-9 9h-7',4.5,'#444956') + group('plug',rod(24,9,24,24,2.6,'m') + rod(40,9,40,24,2.6,'m') +
      M('M16 22h32v8c0 17-32 17-32 0Z') + rect(14,21,36,6,3,'d')),
    [slide('plug',0,-5)], [['.plug@12','air',.1,500,1400,.3],['.plug@38','click',.8,.9],['.plug@38','thud',140,.35],['.plug@78','tap',1900,.4]]);
  tech('power','power on off shutdown standby start',152, disk(32,32,24,'q') +
    group('switch',tube('M21 20a17 17 0 1 0 22 0M32 11v18',4.5)),
    [track('switch',{12:scale(1.04),34:scale(.83),52:scale(1.06),72:scale(.99)})],
    [['.switch@34','click',.75,.85],['.switch@52','beep',880,.6,.12]]);
  const rack = (y) => rect(7,y,50,17,4,'q') + rect(12,y+5,19,3,1.5,'m') + disk(48,y+8,3,'b');
  tech('server','host hosting network rack infrastructure hosting status',150,
    group('upper',rack(12)) + group('lower',rack(35)),
    [slide('upper',2,-2),track('lower',{20:shift(-.5,0),46:shift(-3,2),74:shift(.5,0)})],
    [['.upper@12','click',.45,.85],['.upper@38','beep',659.25,.65,.09],['.lower@46','beep',880,.5,.09]]);
  KI.add(icons);
})();
