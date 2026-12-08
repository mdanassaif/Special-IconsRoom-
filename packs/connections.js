/* Communication, social actions and media controls. */
(() => {
  const { M, SPEC, group, rect, disk, rod, ink, tube, shift, rotate, scale, track, slide, tilt, pulse, illustration } = KI.h;
  const icons = [];
  const add = cat => (n,t,h,art,motion,snd,options={}) => icons.push(illustration({n,t,cat,h,art,motion,snd,...options}));
  const comm = add('Communication'), social = add('Social'), media = add('Media');
  const bubble = M('M7 20q0-8 9-8h31q9 0 9 9v16q0 9-9 9H28L15 55l1-9q-9 0-9-9Z');
  const avatar = (x,y,r,mat='b') => disk(x,y,r,mat) +
    M('M'+(x-1.65*r)+' '+(y+2.7*r)+'q0-'+(1.55*r)+' '+(1.65*r)+'-'+(1.55*r)+'t'+(1.65*r)+' '+(1.55*r)+'q-'+(1.65*r)+' '+(.5*r)+'-'+(3.3*r)+' 0Z',mat);

  comm('at-sign','mention email address handle username contact',260,
    group('coil',tube('M43 22l-2 16q0 7 7 4c13-6 11-32-7-35C23 3 8 14 7 31 5 49 23 61 41 54',5.2)) +
    group('letter',tube('M41 26c-4-10-18-5-19 7-2 12 13 15 18 2',4.8)),
    [tilt('coil',-13,[32,32]),pulse('letter',1.12)], [['.coil@12','air',.17,650,2300,.4],['.letter@34','pluck',659.25,.65,.3]]);
  comm('message-plus','new message compose chat conversation start',164,
    bubble + group('plus',rod(23,29,41,29,2.8,'w') + rod(32,20,32,38,2.8,'w')),
    [track('plus',{12:scale(.85),34:scale(1.24)+' '+rotate(6),56:scale(.96),75:scale(1.02)})],
    [['.plus@12','tap',1750,.4],['.plus@34','pop',740,.7]]);
  comm('mail-open','email envelope open read letter mailbox',81,
    M('M6 27 29 9q3-3 6 0l23 18v23H6Z','d') +
    group('letter',rect(14,16,36,32,4,'p') + ink('M20 23h23M20 29h18',2.3,'#a1a7a8')) +
    M('M6 26l24 14q2 2 5 0l23-14v23q0 5-6 5H12q-6 0-6-5Z') + ink('M9 50l15-12m31 12L41 38',1.5,'#a57d47'),
    [track('letter',{12:shift(0,2),38:shift(0,-8)+' '+rotate(-4),58:shift(0,-6),82:shift(0,1)})],
    [['.letter@12','paper',.11,.45],['.letter@38','paper',.24,.75],['.letter@82','tap',1700,.4]]);
  comm('contacts','address book people directory contact card phonebook',34,
    rect(12,7,36,49,5,'p') + rect(46,14,7,10,2,'c') + rect(46,27,7,10,2,'b') +
    group('cover',rect(10,7,37,47,5) + avatar(29,25,5.6,'w') + ink('M20 46h17',2,'#fffd')),
    [track('cover',{12:scale(1.02,1),40:scale(.57,1)+' '+rotate(-2),61:scale(.66,1),82:scale(1.02,1)},[11,32])],
    [['.cover@12','paper',.12,.45],['.cover@40','paper',.24,.75],['.cover@82','wood',600,.45]],{h2:172});
  comm('video-call','meeting conference facetime webcam camera call',201,
    group('body',rect(5,13,40,37,7) + avatar(25,26,4.6,'w')) +
    group('lens',M('M44 25l11-8q3-2 3 2v27q0 3-3 1l-11-8Z','d')),
    [slide('lens',3,0),pulse('body',1.07)], [['.body@12','click',.45,1],['.lens@38','beep',783.99,.65,.1],['.lens@78','beep',1046.5,.45,.08]]);
  comm('bell-off','mute notifications silent do not disturb alarm disabled',78,
    disk(32,49,5,'m') + M('M11 43q5-5 5-14 0-16 13-18 0-7 6-5l1 5q13 3 13 18 0 10 5 14v3H11Z') +
    group('slash',rod(10,10,54,53,3.4,'q')),
    [track('slash',{12:shift(-1,-1),34:shift(2,2)+' '+scale(1.08),60:scale(.98)})],
    [['.slash@12','air',.14,1100,500,.45],['.slash@34','click',.7,.7],['.slash@34','wood',520,.35]]);
  comm('reply','respond message email answer arrow back',252,
    group('return',M('M5 30 28 10v13q23-1 30 26-12-14-30-11v12Z')),
    [track('return',{12:shift(2,1)+' '+scale(.95),36:shift(-4,-2)+' '+rotate(-5),58:shift(1,0),78:rotate(-1)})],
    [['.return@12','paper',.14,.5],['.return@36','air',.18,650,2300,.7],['.return@78','wood',780,.4]]);

  const up = M('M23 28c4-3 9-11 10-18 1-6 9-5 10 1l-2 12h9q8 0 6 8l-4 16q-1 6-8 6H29l-6-3Z');
  const down = M('M23 35c4 3 9 11 10 18 1 6 9 5 10-1l-2-12h9q8 0 6-8l-4-16q-1-6-8-6H29l-6 3Z');
  social('thumbs-up','like approve good vote up feedback positive',81,
    group('hand',up + rect(8,26,14,27,4,'c') + disk(15,46,1.8,'mr')),
    [track('hand',{12:rotate(7),34:rotate(-12)+' '+shift(0,-2),54:rotate(3),78:rotate(-1)},[16,46])],
    [['.hand@12','tap',1600,.45],['.hand@34','pop',730,.75]],{h2:234});
  social('thumbs-down','dislike disagree vote down feedback negative',73,
    group('hand',down + rect(8,10,14,27,4,'c') + disk(15,17,1.8,'mr')),
    [track('hand',{12:rotate(-4),38:rotate(13)+' '+shift(0,2),56:rotate(-3),76:rotate(1)},[16,17])],
    [['.hand@12','tap',1800,.45],['.hand@38','thud',145,.65]],{h2:25});
  const addBadge = (mark) => group('badge',disk(47,42,11,'c') + ink(mark,3,'white'));
  social('user-plus','invite add person signup register follow new user',229,
    avatar(24,20,10) + addBadge('M41 42h12M47 36v12'),
    [pulse('badge',1.2)], [['.badge@12','tap',1750,.4],['.badge@34','pop',680,.7]],{h2:155});
  social('users','group team members people community audience',248,
    group('back',avatar(42,20,8,'c')) + group('front',avatar(24,24,10)),
    [slide('back',3,-2),slide('front',-2,1)],
    [['.back@12','tap',2100,.4],['.front@38','pop',540,.7]],{h2:185});
  social('share','share social network forward distribute nodes',185,
    tube('M17 32 45 15M17 32l28 16',4) + disk(16,32,8) +
    group('upper',disk(46,14,8,'c')) + group('lower',disk(46,49,8,'c')),
    [pulse('upper',1.21),track('lower',{24:scale(.94),48:scale(1.2),72:scale(.97)})],
    [['.upper@12','tap',1800,.4],['.upper@34','pop',580,.7],['.lower@48','pop',780,.55]],{h2:236});
  social('user-check','member verified approved account person accepted',278,
    avatar(24,20,10) + addBadge('M41 42l4 4 8-9'),
    [track('badge',{12:rotate(-8)+' '+scale(.94),36:rotate(4)+' '+scale(1.19),62:rotate(-2)})],
    [['.badge@12','tap',2100,.4],['.badge@36','click',.75,1.25]],{h2:159});
  social('flag','report flag issue mark milestone feedback',19,
    rod(14,9,14,54,2.4,'m') + disk(14,7,2.8,'mr') +
    group('cloth',M('M16 11q10-6 20-1t18-1v24q-9 6-19 1t-19 0Z')),
    [track('cloth',{12:scale(.93,1),35:scale(1.05,.94)+' skewY(7deg)',56:scale(.94,1.02)+' skewY(-5deg)',76:'skewY(2deg)'},[16,22])],
    [['.cloth@12','air',.22,600,1800,.5],['.cloth@35','paper',.16,.65],['.cloth@56','paper',.13,.4]]);

  const triangle = M('M18 11q0-4 4-2l32 20q5 3 0 6L22 55q-4 2-4-2Z');
  media('play','play start resume video audio playback media',154,group('playhead',triangle),
    [track('playhead',{12:shift(-2,0)+' '+scale(.94),34:shift(4,0)+' '+scale(1.05),58:shift(-.8,0)})],
    [['.playhead@12','click',.55,.95],['.playhead@34','sweep',523.25,880,.6,.13]]);
  media('pause','pause playback hold video audio media',81,
    group('left',rect(13,10,14,44,4)) + group('right',rect(37,10,14,44,4)),
    [slide('left',4,0),slide('right',-4,0)], [['.left@12','tap',1850,.4],['.right@38','click',.8,.95],['.right@38','thud',125,.35]]);
  media('stop','stop playback recording end square media',22,group('block',rect(11,11,42,42,8)),
    [track('block',{12:scale(1.04),34:scale(.82),50:scale(1.035),72:scale(.99)})],
    [['.block@34','thud',120,.8],['.block@50','click',.4,.85]]);
  for (const [n,t,shape,edge,dx] of [
    ['skip-forward','skip next track chapter music forward','M10 13q0-3 3-1l28 17q4 3 0 6L13 52q-3 2-3-1Z',46,4],
    ['skip-back','skip previous track chapter music backward','M54 13q0-3-3-1L23 29q-4 3 0 6l28 17q3 2 3-1Z',10,-4]]) {
    media(n,t,244,group('head',M(shape)) + group('stopper',rect(edge,12,7,40,3,'m')),
      [slide('head',dx,0),track('stopper',{38:shift(0,0),45:shift(dx*.42,0),61:shift(0,0)})],
      [['.head@12','air',.12,750,2300,.4],['.head@38','click',.75,1.15],['.head@38','wood',790,.4]]);
  }
  media('volume-off','speaker volume mute muted audio off silence',265,
    M('M7 24h10l15-13q2-2 2 2v38q0 3-3 1L17 40H7Z') +
    group('cross',rod(43,25,55,39,2.6,'c') + rod(55,25,43,39,2.6,'c')),
    [track('cross',{12:rotate(-8),36:rotate(5)+' '+scale(1.18),56:scale(.94),74:rotate(-2)})],
    [['.cross@12','tap',1900,.4],['.cross@36','click',.7,.75],['.cross@36','wood',560,.35]],{h2:16});
  const holes = [13,23,33,43].map(x=>rect(x,15,5,4,1,'p') + rect(x,45,5,4,1,'p')).join('');
  media('film','movie reel cinema filmstrip video frames',246,
    group('strip',rect(6,11,52,42,4,'q') + holes + rect(11,23,19,18,2) + rect(34,23,19,18,2,'c')),
    [track('strip',{12:shift(1,0),27:shift(-4,0),46:shift(-4,0),57:shift(3,0),80:shift(-.5,0)})],
    [['.strip@27','click',.7,1],['.strip@57','click',.65,1.15],['.strip@57','wood',760,.35]],{h2:185});
  media('palette','color art paint design theme swatches artist',48,
    group('palette',M('M53 34c-9 0-13 2-10 8 5 11-6 16-16 12C5 49 2 28 15 15c15-16 40-9 43 9 1 6-1 10-5 10Z','o') +
      disk(18,31,4,'w') + disk(22,19,4,'b') + disk(35,15,4,'c') + disk(47,21,4,'w') + disk(29,45,4,'q')),
    [tilt('palette',-12,[29,44])], [['.palette@12','tap',1650,.4],['.palette@36','wood',680,.7]],{h2:215});
  media('crop','crop photo trim resize frame image editor',182,
    group('far',tube('M13 19h33v34',5)) + group('near',tube('M19 8v37h37',6)),
    [slide('far',-4,4),slide('near',4,-4)], [['.near@12','click',.45,1.2],['.far@38','click',.75,.9],['.far@38','wood',640,.34]]);
  KI.add(icons);
})();
