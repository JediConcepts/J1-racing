# Monaco, traced from the real circuit

Asked by Jamie on 16 Dec 2026 ("yes" to redrawing Monaco from the real map).
Branch `monaco-real`, cut from `main` at 91a4cc7.

## Where the shape comes from

OpenStreetMap relation 148194, "Circuit de Monaco" (tagged length 3337).
Its 41 racing ways, without the pit lane, joined into one loop:
3,332 m, two joins of 5 m and 18 m, tunnel tagged from 1,424 m to 1,888 m.
Licence: ODbL 1.0, so the game and THIRD-PARTY.md carry
"Circuit outline © OpenStreetMap contributors". The raw download and the
script that turns it into control points live in `tools/monaco-osm/`, so the
points can be made again.

OpenStreetMap has no heights. They are set by hand from the known profile:
level along the harbour, climbing about 42 m from Sainte Devote to Casino,
falling through Mirabeau and the hairpin to sea level at Portier, level
through the tunnel and round the harbour.

## What changes in the engine, for this circuit only

The real corners go down to 9 to 16 m radius. Today the engine:

1. never sets a computer driver's target below 20 m/s (72 km/h);
2. judges curvature over about 100 m of road (smoothing 7 samples, 2 passes);
3. offsets the racing line by `curv * 700`, smoothed over a long window.

On a hairpin that means the AI arrives far too fast and goes into the wall.
New optional fields on a circuit's definition, defaulting to today's values so
the other four circuits do not move a single float (sim parity must still pass
for them unchanged):

- `vMin`: the lowest target speed (Monaco about 11 m/s);
- `curvSmooth`: [window, passes] for curvature (Monaco about [3, 2]);
- `lineGain` and `lineSmooth` for the racing line.

The tightest bends are eased to a minimum of about 14 m radius, so a keyboard
or a phone can get round them. The shape and the order of the corners are kept.

## Circuit id and the leaderboard

The new layout is a new circuit: `monaco-gp-v2`. Times set on the old layout
cannot be compared with the new ones. The id appears in about 20 places
(scenery switches, first visit, saved settings, title camera, sky, tests);
they move to one constant. Saved settings that name `monaco-gp-v1` are read
as `monaco-gp-v2`.

The database only takes times for circuits in `track_versions`. Migration
`0018_seed_monaco_v2_track.sql` adds the row; Jamie runs it, as with Las
Vegas. Until then the circuit carries `board: false`, so the game posts
nothing for it and says so. Old Monaco times stay in the database, untouched.

## Scenery

The Monaco scenery uses fixed sample numbers (tunnel 470 to 575, harbour
side 540 to 880, open stretches 0 to 220 and 640 to the end, harbour height
at sample 700, no signs 460 to 580). They are replaced with ranges worked out
from the real geometry: the tunnel from the OpenStreetMap tunnel tag, the
harbour from where the water really is (inside the loop, beside the pit
straight and the Pool).

The title camera (`TITLE_OPENING`) and the dusk sun bearing were found by
looking at the old layout. They are set again from the new geometry; Jamie
judges them on the test site.

## Checks before anything is pushed

- `node tools/bake-tracks.js`, then `node test/track-bake.test.js`
- `node test/physics.test.js` (banking signs, every circuit)
- `node test/sim-parity.test.js`: the four other circuits unchanged;
  Monaco v2 recorded new
- a headless race on Monaco v2: every AI car finishes, none stuck on a wall
- `node build.js && node test/picture.js`

## Gates

- Push to `test` (publishes to mcl64-test): roast, then Jamie's GO.
  Ask first whether Brixly has excluded the folders from cPGuard, because
  the test upload may be removed like the live one was.
- Migration 0018: Jamie runs it.
- Live: only after Jamie has driven it on the test site.
