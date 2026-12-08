/* Everyday objects for checkout, travel, home, nature and forecasts. */
(() => {
  const { C, M, SPEC, group, rect, disk, rod, ink, tube, shift, rotate, scale, track, slide, tilt, pulse, illustration } = KI.h;
  const icons = [];
  const add = cat => (n,t,h,art,motion,snd,options={}) => icons.push(illustration({n,t,cat,h,art,motion,snd,...options}));
  const shop = add('Commerce'), travel = add('Travel'), home = add('Home'), nature = add('Nature'), weather = add('Weather');

  shop('basket','shopping basket groceries buy checkout market',35,
    group('handles',rod(14,28,25,11,2.8,'m') + rod(50,28,39,11,2.8,'m')) +
    M('M7 27h50l-6 23q-1 4-5 4H18q-4 0-5-4Z') + rect(5,23,54,8,3,'c') +
    ink('M20 36l2 10m10-10v10m12-10-2 10',3.3,'#fff9'),
    [track('handles',{12:scale(1,1.02),40:scale(1,.43),64:scale(1,.61),84:scale(1,1.05)},[32,27])],
    [['.handles@12','clink',2900,.4],['.handles@40','click',.75,.85],['.handles@84','clink',2300,.4]],{h2:20});
  shop('package','parcel box delivery order shipping cardboard',63,
    M('M8 19 32 7l24 12-24 13Z','p') + M('M8 19l24 13v24L8 42Z','o') +
    M('M32 32l24-13v24L32 56Z') + group('tape',M('M18 14l7-3 24 13-7 4Z','pd') + M('M42 28l7-4v10l-7 4Z','p')) +
    ink('M13 36l9 5',2,'#edd8bf'),
    [track('tape',{12:scale(1,.96),38:shift(2,-4)+' '+rotate(6),58:shift(1,-3),82:shift(0,.5)},[20,14])],
    [['.tape@12','tap',1600,.4],['.tape@38','paper',.23,.75],['.tape@82','wood',500,.45]]);
  const wheel = (x,y,r) => disk(x,y,r,'q') + disk(x,y,r*.43,'mr');
  shop('truck','delivery shipping vehicle courier order tracking transport',85,
    wheel(18,47,7) + wheel(48,47,7) + group('body',rect(4,14,33,28,4) +
      M('M37 22h10l11 12v9H36Z','c') + M('M41 25h5l7 8H41Z','w') + rect(5,40,52,5,2,'m') +
      ink('M11 22h15m-15 6h9',2,'#fff9')),
    [track('body',{12:shift(-2,1),34:shift(2,-3)+' '+rotate(-2),48:shift(1,1),65:shift(0,-1),80:shift(0,.3)},[32,44])],
    [['.body@12','rumble',.25,.55],['.body@48','thud',128,.75],['.body@65','tap',1400,.35]],{h2:226});
  const bars = [[13,2],[18,3],[24,1.5],[29,4],[36,2],[42,3],[48,1.7]].map(([x,w])=>rect(x,18,w,25,.5,'q')).join('');
  shop('barcode','barcode product scan upc sku inventory',16,
    rect(6,11,52,42,5,'p') + bars + group('beam',rect(8,30,48,3,1.5)),
    [track('beam',{12:shift(0,-2),33:shift(0,-12),61:shift(0,13),84:shift(0,-1)})],
    [['.beam@33','air',.16,750,1900,.35],['.beam@61','beep',1174.66,.75,.09]]);
  shop('coupon','discount voucher promotion deal percent offer',347,
    group('ticket',M('M10 14h44q3 0 3 3v9c-9 0-9 12 0 12v9q0 3-3 3H10q-3 0-3-3v-9c9 0 9-12 0-12v-9q0-3 3-3Z') +
      ink('M23 41l15-19',3,'#fff') + disk(24,25,3.3,'w') + disk(38,38,3.3,'w') +
      ink('M46 18v4m0 6v4m0 6v4',1.5,'#fff9')),
    [tilt('ticket',-12,[18,31])], [['.ticket@12','paper',.12,.45],['.ticket@36','paper',.22,.75],['.ticket@74','tap',2200,.35]]);
  const buttons = [30,38,46].map(y=>[19,27,35].map(x=>rect(x,y,5,5,1.2,'p')).join('')).join('');
  shop('calculator','calculate totals finance math estimate accounting',210,
    rect(12,5,40,52,6,'q') + rect(17,11,30,12,2) + ink('M31 16h4m4 0h4',2,'#efffff') +
    buttons + group('equals',rect(42,38,5,13,2,'c') + ink('M43 43h3m-3 3h3',1,'#fff')),
    [track('equals',{12:scale(1.06),34:shift(0,1)+' '+scale(.85,.86),55:scale(1.035),75:scale(.98)})],
    [['.equals@34','click',.8,.95],['.equals@55','beep',880,.45,.07]],{h2:66});
  shop('banknote','cash money bill payment currency cashout',151,
    group('note',rect(5,16,54,33,4) + rect(10,20,44,25,3,'d') + disk(32,32,9,'p') +
      ink('M32 27v10',2.6,'#73946e') + disk(16,32,2.2,'w') + disk(48,32,2.2,'w')),
    [track('note',{12:rotate(-3),32:shift(0,-4)+' skewY(-6deg)',52:'skewY(5deg)',74:'skewY(-2deg)'})],
    [['.note@12','paper',.16,.5],['.note@32','paper',.22,.75],['.note@52','paper',.13,.4]]);

  travel('map','folded map explore city navigation directions paper',165,
    group('left',M('M6 16l17-7v40L6 56Z','b') + ink('M9 32l10-4',3,'#fff')) +
    M('M23 9l18 7v40l-18-7Z','p') + ink('M26 26l12 13',3,'#e2ac61') +
    group('right',M('M41 16l17-7v40l-17 7Z','c') + ink('M44 40l11-9',3,'#fff')),
    [track('left',{12:scale(1.03,1),38:scale(.56,1),65:scale(.9,1),82:scale(1.03,1)},[23,32]),
      track('right',{16:scale(1.03,1),44:scale(.63,1),68:scale(.93,1),85:scale(1.02,1)},[41,32])],
    [['.left@12','paper',.14,.45],['.left@38','paper',.22,.75],['.right@85','paper',.12,.4]],{h2:203});
  travel('train','railway metro rail transit public transport subway',242,
    ink('M22 46l-7 10m27-10 7 10M20 52h24',3,'#606775') + group('cab',rect(13,7,38,42,9) +
      rect(17,14,30,17,4,'q') + ink('M32 15v14',2,'#9ab7cd') + disk(21,39,3,'w') + disk(43,39,3,'w') + rect(26,9,12,3,1.5,'p')),
    [track('cab',{12:shift(0,-1),36:scale(1.1,1.06)+' '+shift(0,1),55:rotate(-2),74:rotate(1)},[32,48])],
    [['.cab@12','rumble',.29,.65],['.cab@36','thud',115,.6],['.cab@55','clink',2400,.35]]);
  travel('bus','public bus transit shuttle transportation route',84,
    wheel(17,48,6) + wheel(47,48,6) + group('body',rect(5,14,54,33,6) +
      rect(9,19,10,12,1.5,'q') + rect(22,19,10,12,1.5,'q') + rect(35,19,10,12,1.5,'q') +
      rect(48,20,7,21,2,'q') + ink('M10 38h32',2,'#fff9')),
    [track('body',{12:shift(-2,0),35:shift(2,-2),50:shift(1,1)+' '+rotate(2),68:rotate(-1),85:shift(0,.3)})],
    [['.body@12','rumble',.25,.55],['.body@50','thud',125,.65],['.body@68','honk',310,.45,.11]]);
  const rim = x => ink('M'+(x-10)+' 43a10 10 0 1 0 20 0a10 10 0 1 0-20 0Z',3.6,'#394354') +
    ink('M'+x+' 34v18m-9-9h18',1.3,'#a1acbb');
  travel('bicycle','bike cycle cycling ride transport fitness',173,
    rim(15) + rim(49) + tube('M15 43l10-19 8 19H15l24-17 10 17-9-27',3.3) +
    rod(19,22,28,22,2,'q') + rod(38,15,45,15,1.8,'q') +
    group('crank',rod(29,39,37,47,1.8,'m') + rod(35,47,40,47,1.4,'q')),
    [track('crank',{10:rotate(-15),38:rotate(165),70:rotate(335),88:rotate(365),100:rotate(360)},[33,43])],
    [['.crank@10','click',.4,.85],['.crank@38','click',.65,1.2],['.crank@70','clink',3100,.45]]);
  travel('ticket','boarding pass admission event ticket booking reservation',259,
    group('pass',M('M8 15h48q2 0 2 2v10q-8 0-8 5t8 5v10q0 2-2 2H8q-2 0-2-2V37q8 0 8-5t-8-5V17q0-2 2-2Z','p') +
      group('stub',rect(38,17,7,30,2) + ink('M34 19v3m0 4v3m0 4v3m0 4v4',1.4,'#9a8f85')) +
      ink('M17 24h11m-11 6h9m-9 7h8',2.3,'#857888')),
    [tilt('pass',-6,[15,32]),tilt('stub',7,[37,31])],
    [['.pass@12','paper',.16,.5],['.stub@36','crumple',.11],['.pass@74','paper',.11,.45]]);
  travel('navigation','gps current location direction arrow locate position',235,
    group('needle',M('M7 32 55 8q2-1 1 2L37 56q-1 3-3 0l-7-20-19-1q-3 0-1-3Z') +
      M('M28 34 52 12 36 51Z','d')),
    [track('needle',{12:rotate(-8),36:rotate(26)+' '+shift(1,-2),54:rotate(-6),73:rotate(3),88:rotate(-1)},[31,32])],
    [['.needle@12','tap',2200,.4],['.needle@36','sweep',659.25,1046.5,.65,.2]]);
  travel('route','itinerary path journey waypoints directions trip',187,
    tube('M16 47h27c12 0 12-15 0-15H24c-12 0-12-15 0-15h19',3.5) + disk(15,47,6,'c') +
    group('pin',M('M47 4c-11 0-13 12-7 18l7 8 7-8c6-7 4-18-7-18Z') + disk(47,14,3.5,'w')),
    [track('pin',{12:scale(1.07,.92),34:shift(0,-4),54:scale(1.1,.87),74:scale(.96,1.03)},[47,29])],
    [['.pin@12','tap',1950,.4],['.pin@54','pop',560,.7]],{h2:42});

  home('lightbulb','idea innovation light bulb lighting bright suggestion',86,
    group('bulb',M('M23 40c0-5-9-9-9-19 0-21 36-21 36 0 0 10-9 14-9 19Z') +
      ink('M26 24l6 7 6-7m-6 7v10',2.2,'#9c6f2b') + SPEC(23,15,4,2,-42)) +
    rect(24,39,16,12,3,'m') + rect(27,50,10,4,2,'q') + ink('M26 43h12m-11 4h10',1.5,'#66707b'),
    [pulse('bulb',1.13)], [['.bulb@12','click',.65,.8],['.bulb@34','glass',1318.5,.55,.45]]);
  home('door','room door open entrance exit doorway access',35,
    rect(10,6,43,50,4,'o') + rect(14,10,35,44,2,'q') +
    group('panel',rect(15,10,33,44,2) + rect(20,15,22,16,2,'d') + disk(41,36,2.6,'mr')),
    [track('panel',{12:scale(1.02,1),39:scale(.38,.98)+' skewY(-8deg)',62:scale(.43,.98)+' skewY(-7deg)',86:scale(1.02,1)},[15,32])],
    [['.panel@12','click',.65,.8],['.panel@39','wood',540,.48],['.panel@86','thud',125,.7]]);
  home('armchair','seat chair lounge living room furniture',176,
    rod(16,44,15,54,2.3,'o') + rod(48,44,49,54,2.3,'o') + rect(13,10,38,33,9) +
    group('seat',rect(13,34,38,13,5,'d')) + rect(7,29,10,20,5) + rect(47,29,10,20,5),
    [track('seat',{12:shift(0,-1),38:shift(0,4)+' '+scale(1.04,.8),59:shift(0,-1.3),78:shift(0,.5)})],
    [['.seat@12','air',.13,500,1200,.35],['.seat@38','thud',85,.8],['.seat@59','wood',420,.4]]);
  home('wrench','tools repair maintenance service spanner hardware',222,
    group('tool',M('M54 8c-9-4-19 0-20 10l1 6-23 19c-8 7 2 17 9 10l21-24c11 2 19-8 15-18l-8 9-7-2-1-6Z','m') + disk(17,48,3,'q')),
    [tilt('tool',-20,[45,18])], [['.tool@12','clink',2900,.45],['.tool@36','click',.7,.85],['.tool@74','clink',2200,.45]]);
  home('wall-outlet','electricity wall outlet power socket plug energy',77,
    rect(12,6,40,50,6,'p') + disk(32,31,15,'k') + group('face',disk(32,31,12,'w') +
      rect(25,26,3,7,1,'q') + rect(36,26,3,7,1,'q') + disk(32,37,2,'q')) + disk(32,11,1.5,'mr') + disk(32,50,1.5,'mr'),
    [track('face',{12:scale(1.03),36:scale(.87),60:scale(1.04),82:scale(.99)})],
    [['.face@12','click',.5,1],['.face@36','thud',170,.6]]);
  const windows = [18,27,36].map(y=>[19,28,37].map(x=>rect(x,y,5,5,1,'w')).join('')).join('');
  home('building','office company business property apartments address',225,
    group('tower',rect(12,8,39,47,3) + rect(10,7,43,5,2,'m') + windows +
      group('entry',rect(26,44,12,11,2,'q') + ink('M32 46v8',1.4,'#d9e7ed'))),
    [track('tower',{12:scale(1.02,.97),36:scale(.98,1.06),58:scale(1.01,.985)},[31,55]),slide('entry',0,-2)],
    [['.tower@12','thud',105,.55],['.entry@38','click',.65,.8]]);

  const petal = (x,y) => disk(x,y,8.4,'b');
  nature('flower','blossom bloom garden floral spring',348,
    rod(32,27,32,54,2.6,'c') + M('M31 48q-13-1-14-12 12 0 14 12Z','c') +
    group('bloom',petal(32,14) + petal(42,22) + petal(38,33) + petal(26,33) + petal(22,22) + disk(32,24,6,'p')),
    [tilt('bloom',15,[32,34])], [['.bloom@12','air',.2,600,1400,.45],['.bloom@36','paper',.15,.6]],{h2:145});
  nature('seedling','sprout sustainability seed growth eco planting',148,
    M('M10 54q5-14 17-12 9-6 18 0 8 2 10 12Z','o') + group('shoot',rod(32,23,32,46,2,'d') +
      M('M32 34Q8 34 9 17q18-3 23 17Z') + M('M32 26Q34 8 55 9q-2 17-23 17Z','c')),
    [track('shoot',{12:scale(1.04,.85),40:scale(.96,1.13)+' '+rotate(4),62:rotate(-3),80:rotate(1)},[32,45])],
    [['.shoot@12','wood',540,.4],['.shoot@40','pop',520,.65],['.shoot@62','paper',.12,.45]],{h2:126});
  nature('mountain','summit mountains terrain hiking landscape peak',215,
    group('back',M('M28 52 45 18q1-2 3 0l15 34Z','d')) +
    group('peak',M('M3 53 27 10q2-5 5 0l23 43Z') + M('M19 26l8-16q2-5 5 0l9 17-8-3-4 4-4-5Z','w')),
    [slide('back',3,-1),track('peak',{12:shift(0,1),38:shift(0,-4),62:shift(0,.6)})],
    [['.peak@12','rumble',.19,.55],['.peak@38','air',.19,600,1950,.55]]);
  nature('waves','water sea ocean surf swimming tide',204,
    group('back',M('M4 31q8-11 17-3t17 0q12-8 22-1v12H4Z','d')) +
    group('front',M('M4 39q9-12 20-4t19-1q8-5 17-2v12q-9-4-16 2-11 9-22 0-9-6-18 3Z') + ink('M8 39q7-7 14-3',2,'#d6f9ff')),
    [slide('back',3,-2),track('front',{12:shift(-2,1),36:shift(3,-4),57:shift(1,2),78:shift(-1,0)})],
    [['.back@12','air',.23,450,1600,.5],['.front@36','bubble',530,.65],['.front@57','bubble',760,.45]]);

  const fluffy = M('M16 47C1 46 1 27 16 25c1-18 25-24 32-5 18-1 20 26 3 27Z','w');
  weather('cloud','cloudy overcast weather forecast sky',212,
    group('cloud',fluffy + SPEC(25,18,4.2,1.6,-32,.65)),
    [track('cloud',{12:shift(-2,1),38:shift(4,-3)+' '+scale(1.04,.97),62:shift(2,-1),81:shift(-.6,0)}),slide('sh',2,0)],
    [['.cloud@12','air',.22,550,1600,.65],['.cloud@38','rumble',.26,.32],['.cloud@38','air',.28,1500,650,.8]]);
  const flake = 'M32 7v50M10 19l44 26M10 45l44-26M26 12l6 6 6-6M26 52l6-6 6 6M12 26l8-1-2-8M46 47l-2-8 8-1M12 38l8 1-2 8M46 17l-2 8 8 1';
  weather('snowflake','snow ice frozen cold winter weather',220,
    group('flake',tube(flake,3.4) + disk(32,32,4,'w')),
    [track('flake',{12:rotate(-6),37:rotate(27)+' '+shift(0,2),62:rotate(16),84:rotate(-2)},[32,32])],
    [['.flake@12','air',.2,600,2500,.45],['.flake@37','glass',2093,.55,.55]]);
  weather('umbrella','rain umbrella protection wet shower forecast',347,
    ink('M32 21v25q0 10-8 8-4-1-4-6',3.6,'#66757b') +
    group('canopy',M('M5 33q3-21 25-23l2-4 2 4q22 2 25 23-8-5-14 1-7-6-13 0-7-6-14 0-6-6-13-1Z') +
      ink('M32 11q-9 7-13 20m13-20q9 7 13 20',1.4,'#fff8')),
    [track('canopy',{12:scale(.9,1.08),38:scale(1.045,.92),57:scale(.98,1.03),76:scale(1.01,.99)},[32,32])],
    [['.canopy@12','paper',.15,.45],['.canopy@38','pop',520,.75],['.canopy@57','tap',1950,.4]]);
  weather('thermometer','temperature hot cold fever degrees climate weather',18,
    M('M24 14c0-11 17-11 17 0v22c12 11 5 23-9 23-13 0-20-14-8-23Z','w') +
    ink('M45 17h5m-5 7h3m-3 7h5',2,'#82909a') + group('column',rect(29,18,6,29,3)) + disk(32,46,8),
    [track('column',{12:scale(1,.9),40:scale(1,1.26),58:scale(1,1.18),81:scale(1,.97)},[32,46])],
    [['.column@12','bubble',480,.4],['.column@40','sweep',659.25,1046.5,.65,.17]]);
  weather('wind','breeze air gust windy weather forecast',195,
    group('upper',tube('M5 24h31c14 0 14-17 3-16-5 0-7 4-6 7',4.2)) +
    group('middle',tube('M10 34h36q12 0 11-10',4.8)) + group('lower',tube('M6 44h24c12 0 12 14 3 13',4)),
    [slide('upper',4,0),slide('middle',-3,0),track('lower',{20:shift(-1,0),48:shift(5,0),75:shift(-1,0)})],
    [['.upper@12','air',.24,450,1900,.8],['.middle@38','sweep',880,659.25,.30,.16],['.lower@48','air',.2,1400,500,.65]]);
  KI.add(icons);
})();
