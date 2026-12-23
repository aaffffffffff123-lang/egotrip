// Run: node tests/runtime-regression.cjs
// Behavioral checks for scheduling under stalls and repeated ambient updates.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
// Exercise the exact bundle referenced by the HTML, including its integrity checks.
const match = html.match(/"core":(\{"url":"first-load\/core-[a-f0-9]+\.js","sha":"[^"]+","size":\d+\})/);
assert.ok(match, 'Missing game entry in index.html');
const entry = JSON.parse(match[1]);
const bytes = readFileSync(join(__dirname, '..', entry.url));
assert.equal(bytes.length, entry.size);
assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('base64'), entry.sha);
const gameSource = bytes.toString('utf8');
function fn(name) {
  const start = gameSource.indexOf(`function ${name}(`);
  assert(start >= 0, `Missing function ${name}`);
  // The bundle has no line breaks between declarations. Parse through the
  // first closing brace that completes this declaration, including nested blocks.
  for (let i = gameSource.indexOf('}', start); i >= 0; i = gameSource.indexOf('}', i + 1)) {
    const declaration = gameSource.slice(start, i + 1);
    try { new vm.Script(declaration); } catch (error) {
      if (error instanceof SyntaxError) continue;
      throw error;
    }
    return declaration;
  }
  assert.fail('Incomplete game function ' + name);
}
function scheduler(nextT, state = 'running') {
  const starts = [];
  const env = {
    AE: {ctx: {currentTime: 10, state}}, TP: {blowing: false},
    MUS: {running: true, song: {phase: 'solo'}, nextT, look: .34, bars: [], soloH: []},
    gapTick() {}, endSong() {}, fermataTick() {}, musicOnMyHold() {},
    stepBar() { starts.push(env.MUS.nextT); env.MUS.nextT += 2; }
  };
  vm.runInNewContext(fn('schedTick') + '\nschedTick();', env);
  return starts;
}
assert.deepEqual(scheduler(0), [10.04], 'A stall must not play expired bars together');
assert.deepEqual(scheduler(10.2), [10.2], 'On-time accompaniment must keep its beat');
assert.deepEqual(scheduler(0, 'suspended'), [], 'Pause must not schedule audio');

const commands = [];
const gain = {value: .2, cancelAndHoldAtTime: t => commands.push(['hold', t]),
  setTargetAtTime: (...a) => commands.push(['target', ...a])};
const beds = {AE: {ctx: {currentTime: 1}}, BED: {babble: {g: {gain}}}};
vm.runInNewContext(fn('setBed') + '\nfor(let i=0;i<3600;i++)setBed("babble",.12,.3);setBed("babble",0,.3);', beds);
assert.equal(commands.filter(c => c[0] === 'target').length, 2, 'Steady ambience must not flood automation');
assert.equal(commands.at(-1)[1], 0, 'A hush must reach actual silence');

let disconnects = 0;
const live = new Set(), sources = [];
function source() {const node = {start() {}, stop() {}, disconnect() {disconnects++;}, addEventListener(_, cb) {node.end=cb;}}; sources.push(node); return node;}
const graphEnv = {CROWD_AUDIO: {baking: false, graphs: live}, source,
  filter: {disconnect() {disconnects++;}}};
vm.runInNewContext(fn('fxGraph') + '\nconst graph=fxGraph();graph.own(source());graph.own(source());graph.own(filter);', graphEnv);
assert.equal(live.size, 1);
sources[0].end();
assert.equal(disconnects, 0, 'A short noise source must not truncate the longer voice');
sources[1].end();
assert.equal(disconnects, 3, 'All private nodes must disconnect after the last source');
assert.equal(live.size, 0, 'Completed effects must leave the live registry');
console.log('PASS: stalled/on-time/paused scheduling, steady ambience/hush, complete effect cleanup');
