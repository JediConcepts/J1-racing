/* Turns the OpenStreetMap outline of the Circuit de Monaco into the control
 * points of MONACO_CONTROL in src/20-track.js.
 *
 *   node tools/monaco-osm/make-control.js           print a report
 *   node tools/monaco-osm/make-control.js --emit    print the JS array too
 *
 * Input: osm-148194.json beside this file, the relation and its ways as the
 * Overpass API returned them on 16 Dec 2026. Circuit outline © OpenStreetMap
 * contributors, ODbL 1.0.
 *
 * Steps, each one deterministic, so the same input gives the same points:
 *   1. join the racing ways (not the pit lane) into one closed loop;
 *   2. turn it clockwise, the race direction, starting at the start line;
 *   3. project to metres: x east, z south (z = -north), as the game's maps;
 *   4. resample every 2 m and smooth lightly, to take out mapping kinks;
 *   5. open any bend tighter than MIN_RADIUS, about its own centre;
 *   6. thin to control points: closer in the bends, at most MAX_GAP apart;
 *   7. give each point a height from the profile below.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const MAX_GAP = 40;        /* metres between control points on a straight */
const BEND_GAP = 8;        /* metres between control points in a bend */

/* Height above the pit straight, metres, by distance from the start line
   along the race direction. OpenStreetMap carries no heights; these follow
   the known profile: level to Sainte Devote, the climb up Beau Rivage to
   Massenet and Casino, down through Mirabeau, the hairpin itself nearly
   level (its two legs are 14 m apart on the map, so a slope through it puts
   one leg 13 m above the other), down to Portier and on down through the
   tunnel to the harbour, then level round the harbour. */
const PROFILE = [
  [0, 0], [200, 0], [260, 2], [450, 20], [640, 38], [780, 42], [900, 40],
  [1020, 33], [1110, 26], [1330, 23], [1400, 17], [1900, 1], [2000, 0],
  [3400, 0]
];

const src = JSON.parse(fs.readFileSync(path.join(__dirname, 'osm-148194.json'), 'utf8'));
const rel = src.relation.elements.find((e) => e.type === 'relation');
const W = {};
src.relation.elements.filter((e) => e.type === 'way').forEach((w) => { W[w.id] = w; });
const sf = src.startFinish.elements[0];

/* 1. join */
const segs = rel.members
  .filter((m) => m.type === 'way' && m.role === '' && W[m.ref].tags.name !== 'Sortie des stands')
  .map((m) => ({ nodes: W[m.ref].nodes, g: W[m.ref].geometry.map((p) => [p.lat, p.lon]), tunnel: !!W[m.ref].tags.tunnel }));

const R = 6371008.8;
const kx = Math.cos(sf.lat * Math.PI / 180) * R * Math.PI / 180, ky = R * Math.PI / 180;
const proj = (ll) => [(ll[1] - sf.lon) * kx, -(ll[0] - sf.lat) * ky];   /* x east, z south */
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

let cur = segs.shift();
let pts = cur.g.map(proj), tun = cur.g.map(() => cur.tunnel);
let endNode = cur.nodes[cur.nodes.length - 1];
const joins = [];
while (segs.length) {
  const ep = pts[pts.length - 1];
  let best = -1, rev = false, bd = Infinity;
  segs.forEach((s, i) => {
    const da = s.nodes[0] === endNode ? 0 : dist(ep, proj(s.g[0]));
    const db = s.nodes[s.nodes.length - 1] === endNode ? 0 : dist(ep, proj(s.g[s.g.length - 1]));
    if (da < bd) { bd = da; best = i; rev = false; }
    if (db < bd) { bd = db; best = i; rev = true; }
  });
  const s = segs.splice(best, 1)[0];
  let g = s.g.map(proj), nodes = s.nodes;
  if (rev) { g = g.reverse(); nodes = nodes.slice().reverse(); }
  if (bd > 0) joins.push(bd);
  const k = bd === 0 ? 1 : 0;
  pts.push(...g.slice(k)); tun.push(...g.slice(k).map(() => s.tunnel));
  endNode = nodes[nodes.length - 1];
}
if (dist(pts[0], pts[pts.length - 1]) < 0.5) { pts.pop(); tun.pop(); }
if (Math.max(...joins) > 25) throw new Error('a join of ' + Math.max(...joins).toFixed(1) + ' m: the ways do not meet');

/* 2. clockwise from the start line. z runs south, which mirrors the map, so
   clockwise as seen on the map has a POSITIVE shoelace sum in (x, z). */
let area = 0;
for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
if (area < 0) { pts.reverse(); tun.reverse(); }
let s0 = 0, sd = Infinity;
pts.forEach((p, i) => { const d = Math.hypot(p[0], p[1]); if (d < sd) { sd = d; s0 = i; } });
pts = pts.slice(s0).concat(pts.slice(0, s0)); tun = tun.slice(s0).concat(tun.slice(0, s0));

/* Where two ways meet by a gap and not by a shared node, the end of one can
   overlap the start of the next, and the joined line runs a few metres back
   on itself (at the Swimming Pool, 2,676 m). Drop any point where the line
   turns by more than 120 degrees, until there is none. */
function turnAt(p, i) {
  const n = p.length, a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n];
  let t = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]);
  while (t > Math.PI) t -= 2 * Math.PI;
  while (t < -Math.PI) t += 2 * Math.PI;
  return Math.abs(t) * 180 / Math.PI;
}
const spikes = [];
for (let again = true; again;) {
  again = false;
  for (let i = 1; i < pts.length; i++) {
    if (turnAt(pts, i) > 120) { spikes.push(i); pts.splice(i, 1); tun.splice(i, 1); again = true; break; }
  }
}

/* 4. resample every ~2 m, smooth */
function resample(poly, flags, step, count) {
  const cum = [0];
  for (let i = 1; i <= poly.length; i++) cum.push(cum[i - 1] + dist(poly[i - 1], poly[i % poly.length]));
  const L = cum[poly.length], N = count || Math.round(L / step);
  const out = [], fl = [];
  let j = 0;
  for (let k = 0; k < N; k++) {
    const s = k * L / N;
    while (cum[j + 1] < s) j++;
    const t = (s - cum[j]) / (cum[j + 1] - cum[j]);
    const a = poly[j], b = poly[(j + 1) % poly.length];
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    if (flags) fl.push(flags[j]);
  }
  return { pts: out, flags: fl, L };
}
let r = resample(pts, tun, 2);
let P = r.pts; const tunnel = r.flags; const N = P.length; const L0 = r.L;
function smooth(p, sigma, reach) {
  const n = p.length;
  return p.map((_, i) => {
    let sx = 0, sz = 0, w = 0;
    for (let k = -reach; k <= reach; k++) {
      const ww = Math.exp(-k * k / (2 * sigma * sigma)), q = p[(i + k + n) % n];
      sx += q[0] * ww; sz += q[1] * ww; w += ww;
    }
    return [sx / w, sz / w];
  });
}
P = smooth(P, 2, 6);

/* 5. ease the tightest bends */
function radii(p) {
  const n = p.length;
  return p.map((_, i) => {
    const a = p[(i - 5 + n) % n], b = p[i], c = p[(i + 5) % n];
    const cr = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
    return cr < 1e-9 ? Infinity : dist(a, b) * dist(b, c) * dist(c, a) / (2 * cr);
  });
}
const before = Math.min(...radii(P));
/* 5. Open the bends tighter than MIN_RADIUS. Smoothing a bend makes it
   tighter, and pushing single points out sharpens a hairpin's tip (both were
   tried). What works is scaling the whole bend about its own centre of
   curvature: every point within OPEN_REACH samples of the tightest one is
   moved out from that centre, by MIN_RADIUS / radius at the tightest point
   and by less and less towards the ends, so the bend keeps its shape and
   both legs move apart. The car's steering cannot hold a circle under about
   11 m at hairpin speed, and the Fairmont hairpin is about 10 m on the map:
   in a headless race every car stuck there. One bend at a time, tightest
   first, measured again after each. */
const MIN_RADIUS = 15;
const OPEN_REACH = 25;
function centreOf(a, b, c) {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  if (Math.abs(d) < 1e-9) return null;
  const a2 = a[0] * a[0] + a[1] * a[1], b2 = b[0] * b[0] + b[1] * b[1], c2 = c[0] * c[0] + c[1] * c[1];
  return [(a2 * (b[1] - c[1]) + b2 * (c[1] - a[1]) + c2 * (a[1] - b[1])) / d,
          (a2 * (c[0] - b[0]) + b2 * (a[0] - c[0]) + c2 * (b[0] - a[0])) / d];
}
/* The Nouvelle Chicane is an S, not a one way bend, and scaling it about
   one centre after another (over twenty passes) blew it up into a loop that
   ran back towards Beau Rivage, 14 m from the climb. An S is opened the other
   way: smoothing it straightens it. So in CHICANE (metres along the map's
   line, before scaling) the line is smoothed again, a little at a time, until
   its tightest bend is MIN_RADIUS, and the scaling below leaves it alone. */
const CHICANE = [2000, 2260];
const inChicane = (i) => { const m = i * L0 / N; return m >= CHICANE[0] && m <= CHICANE[1]; };
const chicaneBefore = Math.min(...radii(P).filter((_, i) => inChicane(i)));
for (let pass = 0; pass < 400; pass++) {
  const rad = radii(P);
  if (Math.min(...rad.filter((_, i) => inChicane(i))) >= MIN_RADIUS * 0.97) break;
  const sm = smooth(P, 3, 9);
  P = P.map((p, i) => {
    const m = i * L0 / N;
    const w = clampT((m - CHICANE[0]) / 40) * clampT((CHICANE[1] - m) / 40);
    return [p[0] + (sm[i][0] - p[0]) * w, p[1] + (sm[i][1] - p[1]) * w];
  });
}
function clampT(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
const chicaneAfter = Math.min(...radii(P).filter((_, i) => inChicane(i)));

const opened = [];
for (let pass = 0; pass < 40; pass++) {
  const rad = radii(P);
  let m = -1;
  for (let i = 0; i < N; i++) if (!inChicane(i) && (m < 0 || rad[i] < rad[m])) m = i;
  if (rad[m] >= MIN_RADIUS * 0.97) break;
  const c = centreOf(P[(m - 5 + N) % N], P[m], P[(m + 5) % N]);
  const f = MIN_RADIUS / rad[m];
  opened.push(Math.round(m * L0 / N) + ' m: ' + rad[m].toFixed(1));
  P = P.map((p, i) => {
    let k = i - m; if (k > N / 2) k -= N; if (k < -N / 2) k += N;
    if (Math.abs(k) > OPEN_REACH) return p;
    const w = 0.5 + 0.5 * Math.cos(Math.PI * k / OPEN_REACH);
    const g = 1 + (f - 1) * w;
    return [c[0] + (p[0] - c[0]) * g, c[1] + (p[1] - c[1]) * g];
  });
  P = resample(P, null, 0, N).pts;
}
/* Space the samples evenly again, then scale about the start line to the
   official 3,337 m (the map's centreline comes out a little different). */
const OFFICIAL = 3337;
r = resample(P, null, 0, N);
const scale = OFFICIAL / r.L;
P = r.pts.map((p) => [p[0] * scale, p[1] * scale]);
const L = OFFICIAL;
const rad = radii(P);

/* 6. control points */
const ctrl = [0];
let last = 0;
for (let i = 1; i < N; i++) {
  const gap = (i - last) * L / N;
  const want = rad[i] < 120 ? BEND_GAP : MAX_GAP;
  if (gap >= want) { ctrl.push(i); last = i; }
}
if ((N - last) * L / N < BEND_GAP * 0.6) ctrl.pop();

/* 7. heights. A monotone cubic (Fritsch and Carlson) through PROFILE, so the
   gradient runs on through each point. An ease in and out between each pair
   of points (the first version) levels the road at every point and makes the
   hill a staircase, with nearly 16% between the steps. */
const SLOPE = (function () {
  const n = PROFILE.length, d = [], m = new Array(n).fill(0);
  for (let k = 0; k < n - 1; k++) d.push((PROFILE[k + 1][1] - PROFILE[k][1]) / (PROFILE[k + 1][0] - PROFILE[k][0]));
  for (let k = 1; k < n - 1; k++) {
    if (d[k - 1] * d[k] <= 0) continue;
    const h0 = PROFILE[k][0] - PROFILE[k - 1][0], h1 = PROFILE[k + 1][0] - PROFILE[k][0];
    m[k] = 3 * (h0 + h1) / ((2 * h1 + h0) / d[k - 1] + (h1 + 2 * h0) / d[k]);
  }
  return m;
})();
function heightAt(s) {
  for (let k = 0; k < PROFILE.length - 1; k++) {
    const a = PROFILE[k], b = PROFILE[k + 1];
    if (s <= b[0]) {
      const h = b[0] - a[0], t = (s - a[0]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * h * SLOPE[k] +
        (-2 * t3 + 3 * t2) * b[1] + (t3 - t2) * h * SLOPE[k + 1];
    }
  }
  return 0;
}

const tunnelIdx = tunnel.map((t, i) => (t ? i : -1)).filter((i) => i >= 0);
const report = {
  osmLength: Math.round(L / scale), scale: +scale.toFixed(4), length: Math.round(L),
  joins: joins.map((j) => +j.toFixed(1)),
  tightestBefore: +before.toFixed(1), opened: opened,
  tightestAfter: +Math.min(...rad).toFixed(1),
  chicane: [+chicaneBefore.toFixed(1), +chicaneAfter.toFixed(1)],
  controlPoints: ctrl.length,
  tunnelMetres: [Math.round(tunnelIdx[0] * L / N), Math.round(tunnelIdx[tunnelIdx.length - 1] * L / N)]
};
console.log(JSON.stringify(report));

if (process.argv.includes('--emit')) {
  const rows = ctrl.map((i) => {
    const p = P[i], s = i * L / N;
    return '  [' + [p[0], p[1], heightAt(s)].map((v) => (Math.round(v * 10) / 10).toFixed(1)).join(', ') + ']';
  });
  console.log('var MONACO_CONTROL = [\n' + rows.join(',\n') + '\n];');
}
if (process.argv.includes('--debug')) {
  const out = [];
  for (let i = 0; i < N; i++) if (rad[i] < 90 && rad[i] <= rad[(i + 1) % N] && rad[i] <= rad[(i - 1 + N) % N]) out.push(Math.round(i * L / N) + ':' + rad[i].toFixed(1));
  console.log('under 20 m after easing:', out.join(' '));
}
if (process.argv.includes('--raw')) {
  let c = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[(i - 1 + pts.length) % pts.length], b = pts[i], d = pts[(i + 1) % pts.length];
    const h1 = Math.atan2(b[1] - a[1], b[0] - a[0]), h2 = Math.atan2(d[1] - b[1], d[0] - b[0]);
    let t = (h2 - h1) * 180 / Math.PI; while (t > 180) t -= 360; while (t < -180) t += 360;
    if (Math.abs(t) > 50) console.log('raw', Math.round(c), 'm turn', Math.round(t), 'seg', dist(a, b).toFixed(1), dist(b, d).toFixed(1));
    c += dist(b, d);
  }
}
if (process.argv.includes('--near')) {
  const at = +process.argv[process.argv.indexOf('--near') + 1];
  for (let i = 0; i < N; i++) { const s = i * L / N; if (Math.abs(s - at) < 24) console.log(s.toFixed(0), P[i][0].toFixed(1), P[i][1].toFixed(1), rad[i].toFixed(1)); }
}

/* Corner names, at the distance from the start line where each bend is
   tightest (read off the --debug list). The game wants the index of the
   nearest control point. */
const CORNERS = [
  ['SAINTE DEVOTE', 207], ['BEAU RIVAGE', 472], ['MASSENET', 612], ['CASINO SQUARE', 793],
  ['MIRABEAU', 1070], ['FAIRMONT HAIRPIN', 1210], ['PORTIER', 1381], ['THE TUNNEL', 1600],
  ['NOUVELLE CHICANE', 2106], ['TABAC', 2440], ['SWIMMING POOL', 2610], ['LA RASCASSE', 2958],
  ['ANTHONY NOGHES', 3040]
];
if (process.argv.includes('--emit')) {
  const near = (m) => {
    let best = 0;
    ctrl.forEach((i, k) => { if (Math.abs(i * L / N - m) < Math.abs(ctrl[best] * L / N - m)) best = k; });
    return best;
  };
  console.log('var MONACO_CORNERS = [\n' + CORNERS.map((c) => "  ['" + c[0] + "', " + near(c[1]) + ']').join(',\n') + '\n];');
}
