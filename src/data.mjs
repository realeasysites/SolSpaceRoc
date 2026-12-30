// Everything a client would want changed lives here. Run `node build.mjs` after editing.
export const A='https://app.arketa.co/solspacestudio18';
export const buy=id=>`${A}/pricing/checkout/${id}`;
export const INTRO='Ue2uaaFyVhjQjA080vCb';
export const classes=[
 {k:'foundations',n:'Foundations',room:'Reformer room',ids:'bcpJeKaQrc0B2NscZHCl',min:50,d:'The first reformer class to take. You learn the machine, the moves and your alignment.',tag:'Start here'},
 {k:'signature',n:'Signature',room:'Reformer room',ids:'UWba3vR2hDWGpt26UFia',min:50,d:'Full-body reformer: strength, endurance, mobility and flow. Take about three Foundations classes first.'},
 {k:'advanced',n:'Advanced',room:'Reformer room',ids:'Hbr0kDQXMVVYCZBVFprO',min:50,d:'For experienced movers who want harder exercises and more creative flows.'},
 {k:'mat',n:'Mat',room:'Mat room',ids:'OMloeoF17qHky8bLOqc0',min:45,d:'Mat Pilates stripped back to your breath, your body and the space between the two.',tag:'Start here'},
 {k:'hot',n:'Hot Mat',room:'Mat room',ids:'NrKqVTR0dixXLByAbrLu',min:45,heat:1,d:'The precision of mat Pilates in a heated room. Towels are on us.'},
 {k:'yoga',n:'Yoga',room:'Mat room',ids:'mVXfafYrQfpEdaA6vWou,nClFWOJ4O4vEK9nPkkfX',min:60,d:'An hour of breath, movement and stillness. Look for Hot Yoga on the schedule if you want the heat.'},
 {k:'move',n:'Move',room:'Mat room',ids:'T5jsJCvTW5mmnqzvjHX7',d:'Dance and conditioning set to good music. No dance experience needed.'},
 {k:'recover',n:'Recover',room:'Mat room',ids:'yueUxoG7Bzt69w2N11RV',min:60,d:'Gentle yin yoga, breathwork, light self-massage and aromatherapy.'},
];
export const moods=[
 {q:'I’ve never done Pilates',c:['mat','foundations'],img:'mat',a:'Start with Mat or Foundations',t:'Mat is just you and a mat. Foundations teaches you the reformer from zero. Take whichever time suits you.'},
 {q:'I know my way around a reformer',c:['signature','advanced'],img:'reformers',a:'Signature is your class',t:'Full-body reformer work for 50 minutes. When that feels comfortable, move up to Advanced.'},
 {q:'I want to sweat',c:['hot'],img:'legs',a:'Go for Hot Mat',t:'Mat Pilates in a room between 90 and 100 degrees. Bring water. We have the towels.'},
 {q:'I’m here for yoga',c:['yoga'],img:'yoga',a:'You want Yoga',t:'An hour of breath, movement and stillness. Pick Hot Yoga on the schedule if you want the heat.'},
 {q:'I want to move to music',c:['move'],img:'move',a:'Try Move',t:'Part dance, part total-body conditioning. Nobody is watching your footwork.'},
 {q:'I need to slow down',c:['recover'],img:'stretch',a:'Book Recover',t:'Supported poses, guided breathing and aromatherapy. You leave rested.'},
];
export const prices=[
 {h:'New here',note:'No commitment on either one.',items:[
  ['Two classes, any room',40,'','New clients, one time only. Use both within 30 days of your first class.',INTRO],
  ['One week unlimited',85,'','Every class for 7 days from your first one. Good if you’re only in town for a bit.','JTGsw69bWf2nkAZAH8XR']]},
 {h:'Pay as you go',note:'No commitment. Pack credits don’t expire.',items:[
  ['Mat, one class',25,'','','wn50PJiFm89ziSJV5Kec'],['Mat, 5 classes',110,'','$22 a class','90QKG99aRShzl2LiVJnh'],['Mat, 10 classes',190,'','$19 a class','VD4E2wLxO86SPLqR70yi'],
  ['Reformer, one class',35,'','','0FQuP25oFoPEvW4mdadK'],['Reformer, 5 classes',150,'','$30 a class','hAMcHoTKcPjQoxo8TN6W'],['Reformer, 10 classes',290,'','$29 a class','ZmWO62VXq2MEubUD5HIF']]},
 {h:'Monthly',note:'Six-month commitment and a signed contract. After that it’s month to month with 30 days’ notice. Unused classes don’t roll over.',items:[
  ['Mat, 4 a month',75,'/mo','','DLTXt9zasfYmDtYOqEpe'],['Mat, 8 a month',130,'/mo','','s4oIK1hQr4nloXoBIitT'],['Mat, unlimited',160,'/mo','10% off retail','Wlohkyq8xRFmEOUvJXI2'],
  ['Any room, 4 a month',120,'/mo','','It9QbLe4YK6nVDkajpy7'],['Any room, 8 a month',200,'/mo','','zIMJmpYfDDxcAqxSDw1e'],['Reformer, unlimited',280,'/mo','10% off retail','9kabJwylcWe86DGx8Y9o'],['Any room, unlimited',320,'/mo','10% off retail and member perks','nUlODthPabfoxjE6yK0o']]},
];
export const faq=[
 ['Where do I start?','Foundations in the reformer room or Mat in the mat room. We suggest at least three Foundations classes before Signature.'],
 ['What should I wear?','Close-fitting clothes you can move in. Grip socks are recommended, not required, and we sell them at the studio.'],
 ['What do I bring?','A water bottle. We have a FloWater station to fill it, all the equipment, and towels for heated classes.'],
 ['When should I get there?','About 10 minutes early, so you can check in and settle. There are four private changing areas and cubbies for your things.'],
 ['What’s the difference between reformer and mat?','A reformer is a spring-loaded machine that gives you resistance and support. Mat classes, including heated Pilates, yoga, Move and Recover, are in the mat room.'],
 ['How hot are heated classes?','Between 90 and 100 degrees, depending on the class. Take breaks whenever you need them.'],
 ['Can I come if I’m pregnant or injured?','Talk to your doctor first, then tell your instructor before class so they can offer modifications. Heated classes aren’t recommended during pregnancy.'],
 ['How far ahead can I book?','Seven days. Unlimited members can book 14 days ahead.'],
 ['What if I need to cancel?','Cancel at least 12 hours before class and your credit comes back automatically. Later than that, or a missed class, uses the credit. Unlimited members pay $10 instead.'],
];
