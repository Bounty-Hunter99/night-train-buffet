import { readFileSync, statSync } from 'node:fs';
const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log('FAIL', m)); };
const cars = [...html.matchAll(/\{name:"([^"]+)",\s+wall:/g)];
ok(cars.length === 12, '12 carriages');
const diffs = [...html.matchAll(/\{id:'(\w+)',\s*type:'(\w+)',\s*name:['"](.+?)['"],\s*px:\s*([.\d]+),\s*py:\s*([.\d]+),r:(\d+)\}/g)];
ok(diffs.length === 12, '12 slips per carriage');
ok(new Set(diffs.map(d => d[1])).size === 12, 'unique slip ids');
ok(diffs.every(d => d[3].length > 8), 'every slip named');
ok(diffs.every(d => +d[4] > 0 && +d[4] < 1 && +d[5] > 0 && +d[5] < 1), 'slip coords in panel');
ok(diffs.every(d => +d[6] >= 36), 'slip radius readable');
for (let i = 0; i < diffs.length; i++) for (let j = i + 1; j < diffs.length; j++) {
  const dx = (+diffs[i][4] - +diffs[j][4]) * 614, dy = (+diffs[i][5] - +diffs[j][5]) * 438;
  ok(Math.hypot(dx, dy) > 52, `slips ${diffs[i][1]}/${diffs[j][1]} separated`);
}
ok(12 * diffs.length === 144, 'claim 12 carriages x 12 = 144 slips');
const types = [...new Set(diffs.map(d => d[2]))];
ok(types.length === 6, '6 kinds of slip: ' + types.join(','));
for (const s of ['THE MIDNIGHT TIMETABLE','Who swapped the buffet','SLIPS LEFT','144 slips',
  'CONDUCTOR\'S LOG','SIX KINDS OF SLIP','WHO SWAPPED THE BUFFET','Mabel','Otto','Vera','Casper',
  'DAYLIGHT','AMBER LANTERN','MOONLIGHT','BEFORE','AFTER THE TUNNEL','Hint','Lens','STREAK'])
  ok(html.includes(s), 'UI has ' + s);
for (const s of ['moon turned crescent','lamp went dark','clock jumped','menu flipped','bottle left the shelf',
  'teapot turned teal',"waiter's hat vanished",'cherry vanished','cat changed ends','third cup appeared',
  'flower turned blue','cushion turned plum'])
  ok(html.includes(s), 'named slip: ' + s);
ok(!/https?:\/\//.test(html), 'no network refs');
ok(html.length < 163840, 'index under cap: ' + html.length);
for (const f of ['1-cover.jpg','2-harbour.jpg','3-moonlight.jpg','4-finale-log.jpg']) {
  const st = statSync(new URL('../screenshots/' + f, import.meta.url));
  ok(st.size > 10000 && st.size < 262144, f + ' size ' + st.size);
}
console.log(`${pass}/${pass + fail} pass`);
process.exit(fail ? 1 : 0);
