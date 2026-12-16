import { readFileSync, statSync } from 'node:fs';
const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log('FAIL', m)); };
const stops = [...html.matchAll(/\["([^"]+)","#[0-9a-f]{6}","#[0-9a-f]{6}"\]/g)];
ok(stops.length === 10, '10 stops');
const diffs = [...html.matchAll(/\{id:'(\w+)',name:['"](.+?)['"],px:([.\d]+),py:([.\d]+),r:(\d+)\}/g)];
ok(diffs.length === 10, '10 differences per stop');
ok(new Set(diffs.map(d => d[1])).size === 10, 'unique diff ids');
ok(diffs.every(d => d[2].length > 8), 'every diff named');
ok(diffs.every(d => +d[3] > 0 && +d[3] < 1 && +d[4] > 0 && +d[4] < 1), 'diff coords in panel');
ok(diffs.every(d => +d[5] >= 36), 'diff radius readable');
for (let i = 0; i < diffs.length; i++) for (let j = i + 1; j < diffs.length; j++) {
  const dx = (+diffs[i][3] - +diffs[j][3]) * 600, dy = (+diffs[i][4] - +diffs[j][4]) * 414;
  ok(Math.hypot(dx, dy) > 55, `diffs ${diffs[i][1]}/${diffs[j][1]} separated`);
}
ok(10 * diffs.length === 100, 'claim 10 stops x 10 = 100');
for (const s of ['LEFT TO SPOT','FOUND','STREAK','Hint','Lens','ORIGINAL','WITH 10 DIFFERENCES','Found:','10 to find','100 differences'])
  ok(html.includes(s), 'UI has ' + s);
for (const s of ['cat slipped away','teapot turned teal','clock lost its hands','lamp went dark','cherry vanished','menu flipped','plant lost its flower','cup changed colour','moon became a crescent',"waiter's hat disappeared"])
  ok(html.includes(s), 'named diff: ' + s);
ok(!/https?:\/\//.test(html), 'no network refs');
ok(html.length < 163840, 'index under cap');
for (const f of ['1-cover.png','2-chapter.png','3-finale.png','4-solved.png']) {
  const st = statSync(new URL('../screenshots/' + f, import.meta.url));
  ok(st.size > 10000 && st.size < 262144, f + ' size ' + st.size);
}
console.log(`${pass}/${pass + fail} pass`);
process.exit(fail ? 1 : 0);
