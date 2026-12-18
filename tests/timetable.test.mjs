import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const script = readFileSync(new URL('../index.html', import.meta.url), 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
function render(day, hour, minute, shownDay) {
  const fields = { 'hdr-date': {}, 'hdr-day': {}, tabs: {innerHTML:'',appendChild(){}}, schedule:{innerHTML:''} };
  class FixedDate extends Date {
    constructor(){super(2026,2,16+day-1,hour,minute)}
  }
  const sandbox={ Date:FixedDate, document:{ getElementById(id){return fields[id]}, createElement(){return {}} }};
  runInNewContext(script,sandbox);
  if (shownDay) runInNewContext('render('+JSON.stringify(shownDay)+')',sandbox);
  return fields.schedule.innerHTML;
}
const mark='class="now-row"';
test('Monday at 3 pm: marker precedes active lab, not morning lectures',()=>{
 const html=render(1,15,0);
 assert.ok(html.indexOf(mark)>html.indexOf('Lunch Break'));
 assert.ok(html.indexOf(mark)<html.indexOf('OOP Lab (Lab3)'));
 assert.match(html,/card lab current-class/);
});
test('before classes: marker precedes first lecture',()=>{
 const html=render(1,8,30);
 assert.ok(html.indexOf(mark)<html.indexOf('Software Engineering'));
 assert.doesNotMatch(html,/current-class/);
});
test('after final class: marker follows final slot',()=>{
 const html=render(1,17,0);
 assert.ok(html.indexOf(mark)>html.indexOf('OOP Lab (Lab3)'));
 assert.doesNotMatch(html,/current-class/);
});
test('during break: marker precedes break, classes not highlighted',()=>{
 const html=render(1,11,10);
 assert.ok(html.indexOf(mark)<html.indexOf('Break'));
 assert.ok(html.indexOf(mark)>html.indexOf('OOP with Java'));
 assert.doesNotMatch(html,/current-class/);
});
test('another day has no marker or current class',()=>{
 const html=render(1,15,0,'Tue');
 assert.doesNotMatch(html,/now-row|current-class/);
});
test('Sunday empty state stays intact',()=>{
 const html=render(7,10,0);
 assert.match(html,/No classes/);
});
