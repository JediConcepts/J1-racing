/* =========================================================================
   MCL-64  —  circuit: spline, road ribbon, furniture, racing line
   Layout is hand-authored: a 900m pit straight, a fast downhill esse
   complex, a stop-and-go hairpin, then a blind uphill left onto the line.
   ========================================================================= */

/* SILVERSTONE — a stylised take on the Grand Prix layout: the corner
   sequence, rhythm and proportions of the real circuit, not a survey of it.
   Runs clockwise, as the real one does.

   [x, z, y] with z pointing south, so the array reads like the map. Height is
   flat throughout — crests hide the road behind their own horizon, and this
   camera needs the corner ahead legible at all times. */
var TRACK_CONTROL = [
  [405, 756, 0],    /* pit straight, past the timing line */
  [0, 749, 0],
  [-473, 736, 0],
  [-648, 702, 0],   /* Abbey */
  [-756, 594, 0],
  [-810, 486, 0],   /* Farm Curve */
  [-891, 405, 0],   /* Village */
  [-837, 317, 0],
  [-729, 290, 0],   /* The Loop */
  [-668, 371, 0],
  [-635, 446, 0],   /* Aintree */
  [-338, 479, 0],   /* Wellington Straight */
  [14, 486, 0],
  [149, 473, 0],    /* Brooklands */
  [216, 392, 0],
  [230, 284, 0],    /* Luffield */
  [149, 216, 0],
  [41, 243, 0],
  [-68, 196, 0],    /* Woodcote */
  [-128, 81, 0],
  [-108, -61, 0],   /* Copse */
  [0, -149, 0],
  [122, -257, 0],   /* Maggotts */
  [257, -290, 0],   /* Becketts */
  [365, -236, 0],
  [446, -257, 0],
  [554, -203, 0],   /* Chapel */
  [716, -101, 0],   /* Hangar Straight */
  [797, 88, 0],
  [837, 250, 0],    /* Stowe */
  [797, 385, 0],
  [702, 493, 0],    /* Vale */
  [581, 601, 0],    /* Club */
  [446, 689, 0]
];

/* [name, index into TRACK_CONTROL] */
var CORNER_NAMES = [
  ['ABBEY', 3], ['FARM', 5], ['VILLAGE', 6], ['THE LOOP', 8], ['AINTREE', 10],
  ['BROOKLANDS', 13], ['LUFFIELD', 15], ['WOODCOTE', 18], ['COPSE', 20],
  ['MAGGOTTS', 22], ['BECKETTS', 23], ['CHAPEL', 26], ['STOWE', 29],
  ['VALE', 31], ['CLUB', 32]
];

/* =====================================================================
   CIRCUIT REGISTRY
   Everything a circuit needs is data: control points, corner names, road
   width and how many laps. Curvature, the racing line, the speed profile,
   the straights and the DRS zones are all derived from the geometry, so a
   new circuit is a new entry here and nothing else.

   `id` is what the leaderboard partitions on. Change a circuit's shape and
   you must bump its id, or old times get ranked against a track that no
   longer exists.
   ===================================================================== */


/* Indianapolis Motor Speedway. 2.5 miles of rectangle with rounded corners:
   two 5/8-mile straights, two short chutes, four identical quarter-circle
   turns banked at 9 degrees 12 minutes. Flat throughout — no elevation.

   The point order is REVERSED relative to how it was authored, so the lap runs
   anti-clockwise on left-hand turns as the real 500 does. Checked by summing
   signed curvature over the lap: Silverstone (clockwise in reality) comes to
   -2pi, so anti-clockwise must come to +2pi. Authored, it matched Silverstone
   and therefore ran the wrong way. */
var INDY_CONTROL = [
  [    0, -357,  0],
  [ -126, -357,  0],
  [ -252, -357,  0],
  [ -377, -357,  0],
  [ -503, -357,  0],
  [ -601, -337,  0],
  [ -684, -282,  0],
  [ -740, -199,  0],
  [ -759, -101,  0],
  [ -759,    0,  0],
  [ -759,  101,  0],
  [ -740,  199,  0],
  [ -684,  282,  0],
  [ -601,  337,  0],
  [ -503,  357,  0],
  [ -377,  357,  0],
  [ -252,  357,  0],
  [ -126,  357,  0],
  [    0,  357,  0],
  [  126,  357,  0],
  [  252,  357,  0],
  [  377,  357,  0],
  [  503,  357,  0],
  [  601,  337,  0],
  [  684,  282,  0],
  [  740,  199,  0],
  [  759,  101,  0],
  [  759,    0,  0],
  [  759, -101,  0],
  [  740, -199,  0],
  [  684, -282,  0],
  [  601, -337,  0],
  [  503, -357,  0],
  [  377, -357,  0],
  [  252, -357,  0],
  [  126, -357,  0]
];

var INDY_CORNERS = [['FRONT STRETCH', 0], ['TURN 1', 6], ['TURN 2', 12], ['BACK STRETCH', 18], ['TURN 3', 24], ['TURN 4', 30]];


/* Brands Hatch Grand Prix circuit. 3.9 km, clockwise, and defined by its
   elevation: 34 m between the low point at the bottom of Paddock Hill and the
   summit at Druids. The road falls away the instant you cross the line.

   Corrected from the authored geometry in two ways. The point order was
   mirrored, which inverts chirality and would have made every corner a
   left-hander. And Druids was a 105 degree direction change across two ~47 m
   chords, which drove the spline's minimum radius down to 6.1 m — narrower
   than the road's own half width, so the ribbon and both barriers folded
   through the centreline. The hairpin is now six points on a 28 m arc. */
var BRANDS_CONTROL = [
  [    0,    0, 20],
  [    2, -124, 19],
  [   31, -219, 16],
  [   69, -275,  8],
  [  130, -314,  0],
  [  178, -403,  9],
  [  232, -492, 19],
  [  275, -569, 28],
  [  303, -628, 32],
  [  314, -640, 33],
  [  330, -644, 34],
  [  345, -638, 34],
  [  355, -625, 33],
  [  356, -609, 32],
  [  341, -545, 26],
  [  326, -480, 18],
  [  310, -420, 11],
  [  303, -355,  8],
  [  298, -237,  6],
  [  295, -130,  5],
  [  293,  -24,  6],
  [  290,   53,  8],
  [  306,  113,  9],
  [  391,  160,  6],
  [  492,  207,  3],
  [  590,  255,  1],
  [  666,  293,  1],
  [  728,  347,  2],
  [  772,  430,  8],
  [  791,  506, 13],
  [  791,  577, 14],
  [  758,  667,  8],
  [  711,  750,  3],
  [  661,  809,  4],
  [  598,  849,  7],
  [  519,  873,  9],
  [  436,  885, 10],
  [  355,  878, 11],
  [  275,  849, 13],
  [  199,  809, 15],
  [  128,  750, 16],
  [   77,  676, 18],
  [   45,  591, 19],
  [   19,  501, 20],
  [    2,  397, 20],
  [    0,  243, 20],
  [    0,  113, 20]
];

/* [name, index] PAIRS — mapCorners reads names[c][0] and names[c][1], so an
   array of objects silently yields undefined and every label is dropped. */
var BRANDS_CORNERS = [
  ['PADDOCK HILL BEND', 3], ['DRUIDS', 10], ['GRAHAM HILL BEND', 16],
  ['SURTEES', 22], ['HAWTHORN', 27], ['WESTFIELD', 30], ['DINGLE DELL', 31],
  ['SHEENE CURVE', 34], ['STIRLINGS', 37], ['CLEARWAYS', 40], ['CLARK CURVE', 43]
];

/* CIRCUIT DE MONACO, traced from the real one. 3,337 m, clockwise.
   The outline is OpenStreetMap's (relation 148194; Circuit outline (c)
   OpenStreetMap contributors, ODbL 1.0), joined, smoothed a little and
   thinned by tools/monaco-osm/make-control.js, which writes this array and
   the corner list below: run it again rather than editing them by hand.
   Rows are [x, z, height]: x east, z south, metres, from the start line.
   The heights are set by hand from the known profile (the map has none):
   the climb from Sainte Devote to Casino, about 42 m, then down to the sea.
   Bends under 15 m on the map (the hairpin, about 10 m, and the chicane)
   are opened about their own centres to about 14 m, so the car can turn
   them (make-control.js says why). The old,
   hand drawn layout was monaco-gp-v1. */
var MONACO_CONTROL = [
  [0.1, 0.0, 0.0],
  [-3.2, -40.0, 0.0],
  [-4.1, -80.2, 0.0],
  [-0.4, -120.1, 0.0],
  [9.7, -158.9, 0.0],
  [12.0, -166.6, 0.0],
  [16.4, -192.4, 0.0],
  [18.4, -200.1, 0.0],
  [22.7, -206.8, 0.1],
  [29.7, -210.5, 0.3],
  [69.5, -216.2, 2.0],
  [109.2, -222.2, 4.5],
  [148.2, -231.6, 8.2],
  [186.7, -243.1, 12.5],
  [225.4, -253.8, 16.9],
  [265.1, -259.5, 21.0],
  [279.1, -261.1, 22.4],
  [286.9, -262.6, 23.3],
  [294.6, -265.1, 24.1],
  [330.9, -282.1, 28.6],
  [367.7, -298.2, 32.8],
  [406.2, -309.4, 36.3],
  [413.9, -311.9, 36.8],
  [421.7, -313.7, 37.3],
  [431.6, -312.4, 37.8],
  [439.6, -312.7, 38.2],
  [449.5, -314.3, 38.6],
  [457.3, -316.1, 39.0],
  [464.9, -318.7, 39.3],
  [472.2, -322.0, 39.6],
  [479.2, -326.0, 39.9],
  [485.8, -330.6, 40.2],
  [492.1, -335.6, 40.5],
  [497.9, -341.1, 40.8],
  [503.3, -347.1, 41.0],
  [508.2, -353.5, 41.2],
  [512.2, -360.4, 41.4],
  [515.0, -367.9, 41.6],
  [516.3, -375.8, 41.8],
  [516.4, -383.8, 41.9],
  [515.6, -391.8, 41.9],
  [514.1, -399.7, 42.0],
  [512.0, -407.5, 42.0],
  [507.0, -420.6, 41.9],
  [503.4, -427.8, 41.9],
  [498.8, -434.3, 41.8],
  [476.4, -454.5, 41.3],
  [470.9, -460.3, 41.2],
  [466.4, -467.0, 41.0],
  [463.5, -474.4, 40.8],
  [462.7, -482.4, 40.6],
  [464.0, -490.3, 40.4],
  [466.9, -497.8, 40.2],
  [470.6, -504.9, 40.0],
  [493.9, -537.6, 38.3],
  [517.5, -570.1, 35.8],
  [541.6, -602.2, 33.0],
  [565.6, -634.4, 29.5],
  [575.3, -647.2, 28.0],
  [580.7, -653.2, 27.4],
  [587.7, -656.9, 26.8],
  [595.7, -656.5, 26.4],
  [602.8, -653.0, 26.0],
  [608.4, -647.3, 25.8],
  [612.0, -640.1, 25.7],
  [613.6, -632.3, 25.5],
  [614.3, -624.3, 25.4],
  [615.6, -616.4, 25.2],
  [618.3, -608.8, 25.1],
  [626.6, -595.1, 24.9],
  [630.5, -588.0, 24.8],
  [633.2, -580.5, 24.8],
  [635.5, -570.7, 24.7],
  [638.2, -563.2, 24.6],
  [643.1, -556.9, 24.6],
  [650.4, -553.9, 24.5],
  [658.3, -555.2, 24.5],
  [664.4, -560.3, 24.4],
  [667.1, -567.7, 24.3],
  [665.6, -575.5, 24.3],
  [660.6, -581.7, 24.2],
  [652.6, -587.9, 24.1],
  [646.7, -593.3, 24.0],
  [635.7, -607.6, 23.7],
  [631.4, -614.3, 23.5],
  [629.0, -621.9, 23.4],
  [630.5, -629.7, 23.2],
  [635.7, -635.7, 23.0],
  [642.8, -639.4, 22.6],
  [658.2, -644.2, 21.2],
  [665.7, -647.0, 20.4],
  [680.0, -654.3, 18.7],
  [687.4, -657.3, 17.9],
  [695.3, -659.0, 17.3],
  [703.2, -658.6, 16.8],
  [710.2, -654.7, 16.4],
  [714.0, -647.8, 16.0],
  [714.5, -639.8, 15.6],
  [709.4, -600.0, 13.6],
  [707.1, -559.9, 11.8],
  [701.1, -520.2, 10.2],
  [690.2, -481.6, 8.7],
  [674.5, -444.7, 7.3],
  [654.4, -410.0, 6.0],
  [630.0, -378.1, 4.9],
  [601.9, -349.4, 3.8],
  [570.4, -324.5, 2.9],
  [536.1, -303.8, 2.1],
  [500.3, -285.5, 1.4],
  [464.1, -268.3, 0.9],
  [425.8, -256.2, 0.3],
  [386.5, -248.2, 0.0],
  [347.0, -241.0, 0.0],
  [339.2, -238.9, 0.0],
  [332.3, -234.9, 0.0],
  [327.7, -228.4, 0.0],
  [323.7, -221.4, 0.0],
  [317.5, -216.5, 0.0],
  [309.7, -215.0, 0.0],
  [301.7, -216.0, 0.0],
  [293.9, -217.8, 0.0],
  [285.9, -218.8, 0.0],
  [277.9, -218.6, 0.0],
  [238.1, -213.3, 0.0],
  [198.3, -207.9, 0.0],
  [158.6, -202.3, 0.0],
  [118.9, -196.2, 0.0],
  [89.0, -192.3, 0.0],
  [81.1, -190.7, 0.0],
  [74.0, -187.1, 0.0],
  [68.6, -181.2, 0.0],
  [64.4, -174.4, 0.0],
  [48.5, -137.6, 0.0],
  [40.2, -98.4, 0.0],
  [39.8, -68.3, 0.0],
  [40.6, -60.3, 0.0],
  [42.4, -52.5, 0.0],
  [45.2, -45.0, 0.0],
  [49.7, -38.3, 0.0],
  [55.6, -32.9, 0.0],
  [61.9, -28.0, 0.0],
  [67.8, -22.5, 0.0],
  [72.2, -15.8, 0.0],
  [74.3, -8.1, 0.0],
  [81.1, 31.5, 0.0],
  [85.1, 53.2, 0.0],
  [87.1, 61.0, 0.0],
  [91.0, 68.0, 0.0],
  [96.6, 73.7, 0.0],
  [104.3, 80.2, 0.0],
  [110.1, 85.8, 0.0],
  [114.7, 92.3, 0.0],
  [117.3, 99.9, 0.0],
  [117.4, 107.9, 0.0],
  [114.5, 115.3, 0.0],
  [108.6, 120.7, 0.0],
  [100.9, 122.5, 0.0],
  [93.5, 119.7, 0.0],
  [87.4, 114.5, 0.0],
  [80.6, 107.1, 0.0],
  [74.6, 101.8, 0.0],
  [67.3, 98.6, 0.0],
  [59.4, 99.8, 0.0],
  [53.2, 104.8, 0.0],
  [49.6, 111.9, 0.0],
  [49.0, 119.9, 0.0],
  [51.0, 127.6, 0.0],
  [55.2, 134.4, 0.0],
  [60.8, 140.2, 0.0],
  [74.7, 151.7, 0.0],
  [80.7, 157.0, 0.0],
  [84.9, 163.8, 0.0],
  [102.9, 199.7, 0.0],
  [118.8, 220.3, 0.0],
  [124.5, 226.0, 0.0],
  [130.6, 231.2, 0.0],
  [137.2, 235.8, 0.0],
  [144.2, 239.7, 0.0],
  [159.1, 245.8, 0.0],
  [166.3, 249.2, 0.0],
  [172.4, 254.4, 0.0],
  [175.9, 261.5, 0.0],
  [175.7, 269.5, 0.0],
  [171.3, 276.1, 0.0],
  [164.3, 279.9, 0.0],
  [156.5, 281.8, 0.0],
  [122.8, 287.6, 0.0],
  [114.8, 288.1, 0.0],
  [106.8, 287.8, 0.0],
  [99.1, 285.5, 0.0],
  [93.1, 280.3, 0.0],
  [90.1, 272.9, 0.0],
  [88.5, 265.1, 0.0],
  [86.2, 257.4, 0.0],
  [82.7, 250.2, 0.0],
  [78.2, 243.5, 0.0],
  [55.5, 210.4, 0.0],
  [44.9, 191.1, 0.0],
  [41.9, 183.6, 0.0],
  [30.6, 145.1, 0.0],
  [19.4, 106.5, 0.0],
  [9.9, 67.5, 0.0],
  [3.4, 27.9, 0.0]
];

var MONACO_CORNERS = [
  ['SAINTE DEVOTE', 8],
  ['BEAU RIVAGE', 16],
  ['MASSENET', 21],
  ['CASINO SQUARE', 43],
  ['MIRABEAU', 58],
  ['FAIRMONT HAIRPIN', 73],
  ['PORTIER', 91],
  ['THE TUNNEL', 101],
  ['NOUVELLE CHICANE', 121],
  ['TABAC', 134],
  ['SWIMMING POOL', 149],
  ['LA RASCASSE', 183],
  ['ANTHONY NOGHES', 190]
];

/* LAS VEGAS. A stylised version of the street circuit round the Strip:
   6.2 km, anticlockwise, flat, wide, walls close by. From the line a tight
   complex of four corners, the long run north up Koval Lane, a sweep round
   the sphere, west along Sands Avenue, then nearly 2 km south down the Strip
   between the towers to the chicane at Harmon and back to the line.

   The pit straight has to be the longest run of road with no curve in it,
   because the start line, the grid and the first DRS zone are placed on the
   longest straight (Track.findStraights). The real Strip is longer than the
   pit straight, so here it has two gentle bends, both flat out, that break it
   into shorter runs. The total turning comes to +2 pi, which is
   anticlockwise.

   Every corner is an open arc of 80 m or more. The speed the AI aims for is
   worked out from a curvature smoothed over about 200 m of road at this
   circuit's sample spacing, so a corner much tighter than that is taken too
   fast, and the field went into the walls at the first draft's tight chicane
   and last corner. The straight before each arc runs exactly along the arc's
   first tangent: a spline that bends the wrong way for a few metres there
   banks the road the wrong way too (test/physics.test.js). */
var LAS_VEGAS_CONTROL = [
  [ -529,  1354,   0], /* pit straight */
  [  -50,  1354,   0],
  [  454,  1354,   0],
  [  542,  1351,   0],
  [  605,  1329,   0], /* T1 */
  [  645,  1285,   0],
  [  662,  1222,   0],
  [  674,  1153,   0], /* T2 */
  [  712,  1096,   0],
  [  756,  1046,   0], /* T3 */
  [  771,   970,   0],
  [  771,   882,   0], /* T4 */
  [  771,   504,   0], /* Koval Lane */
  [  771,   151,   0],
  [  735,    62,   0], /* T5 */
  [  645,    25,   0],
  [  605,    25,   0],
  [  542,    13,   0], /* T6 */
  [  504,   -25,   0],
  [  489,   -88,   0],
  [  485,  -164,   0], /* the sphere */
  [  466,  -252,   0],
  [  416,  -321,   0],
  [  340,  -359,   0],
  [  252,  -375,   0],
  [   76,  -384,   0], /* Sands Avenue */
  [ -151,  -393,   0],
  [ -378,  -422,   0],
  [ -554,  -428,   0],
  [ -639,  -428,   0], /* T12 */
  [ -728,  -392,   0],
  [ -765,  -302,   0],
  [ -762,  -202,   0], /* the Strip */
  [ -756,    76,   0],
  [ -876,   403,   0],
  [ -876,   718,   0],
  [ -771,  1033,   0],
  [ -761,  1084,   0], /* Harmon */
  [ -738,  1128,   0],
  [ -743,  1169,   0],
  [ -762,  1216,   0],
  [ -764,  1247,   0], /* T17 */
  [ -747,  1300,   0],
  [ -706,  1339,   0]
];

var LAS_VEGAS_CORNERS = [
  ['KOVAL', 4], ['TWAIN', 14], ['THE GLOBE', 22], ['SANDS', 30],
  ['THE STRIP', 34], ['HARMON', 38], ['PADDOCK', 42]
];

var TRACKS = [
  {
    id: 'monaco-gp-v2',
    geom: 'monaco',   /* key into TRACK_BAKED in 12-trackdata.js */
    name: 'MONACO GRAND PRIX',
    blurb: 'MONTE CARLO STREETS',
    laps: 3,
    halfW: 5.5,          /* Tight street track */
    runoff: 1.5,         /* Armco barriers right against the track; any wider and the
                            two legs of the hairpin, 14 m apart, overlap */
    /* Posts times: supabase/migrations/0018_seed_monaco_v2_track.sql was run
       by the owner on 18 Dec 2026 and monaco-gp-v2 read back through the
       public key before this line changed (see Las Vegas below). */
    board: true,
    /* metres from the first control point, from OpenStreetMap's tunnel tag
       (make-control.js prints them) */
    tunnel: [1422, 1887],
    /* The real corners go down to 10 m. Judged over the default 100 m of
       road they read as gentle, and a target speed never under 20 m/s takes
       the hairpin at twice what the car can turn at: so curvature is smoothed
       over less road here, and the slowest target is lower. Other circuits
       keep the defaults, and their lap times do not move. */
    curvSmooth: [3, 2],
    bankSmooth: [3, 2],
    vMin: 8,
    startAtFirstPoint: true,   /* the real start line, from OpenStreetMap */
    skirtClip: true,     /* pavement stops short of the other roads: see trackSkirt */
    music: 'monaco',
    control: MONACO_CONTROL,
    corners: MONACO_CORNERS
  },
  {
    id: 'las-vegas-v1',
    geom: 'las-vegas',   /* key into TRACK_BAKED in 12-trackdata.js */
    name: 'LAS VEGAS',
    blurb: 'THE STRIP AT NIGHT',
    laps: 3,
    halfW: 7.0,          /* wide street circuit */
    city: true,          /* pavement and no woods: see buildLasVegasScenery */
    /* The database takes a time only for a circuit in its track_versions
       table. Las Vegas was added there on 25 Nov 2026 by
       supabase/migrations/0017_seed_las_vegas_track.sql, run by the owner,
       and read back through the game's own client before this line went: so
       it posts like every other circuit. A circuit added before its row
       exists can still say `board: false` here, and the game then posts
       nothing for it and says so (Game.submitRace, Game.loadBoard). */
    /* Concrete walls. Six metres and not less: in the headless race the
       widest car runs 11.5 m out from the middle of the road, and the
       barrier stops a car at 11.9. */
    runoff: 6.0,
    music: 'vegas',      /* its own theme, Neon Chant */
    control: LAS_VEGAS_CONTROL,
    corners: LAS_VEGAS_CORNERS
  },
  {
    id: 'silverstone-v1',
    geom: 'silverstone',   /* key into TRACK_BAKED in 12-trackdata.js */
    name: 'SILVERSTONE',
    blurb: 'FAST AND OPEN',
    laps: 3,
    halfW: 7.2,          /* 14.4m racing surface */
    runoff: 7.0,         /* sealed runoff before the wall */
    control: TRACK_CONTROL,
    corners: CORNER_NAMES
  },
  {
    id: 'indianapolis-v1',
    geom: 'indianapolis',   /* key into TRACK_BAKED in 12-trackdata.js */
    name: 'INDIANAPOLIS',
    blurb: 'BANKED OVAL',
    laps: 5,
    halfW: 9,
    runoff: 9.0,
    /* The real 9 deg 12 min = 0.1606 rad, kept because it is purely visual.
       BANKING DOES NOT AFFECT GRIP in this model — `bank` never appears in
       30-cars.js; it only tilts the road surface geometry, and latCapacity()
       depends on speed alone. Measured: every value from 0 to 9.2 degrees
       produces an identical lap, to the hundredth of a second. So there is no
       point trading away the look for handling that will not change.

       This corner is flat regardless: a 256 m radius at 216 km/h demands
       14.1 m/s2 and the car has 46, a 3.3x margin. Forcing a lift would need
       a 78 m radius, which is a short oval rather than Indianapolis. */
    bankGain: 90,
    bankMax: 0.1606,
    /* crowd the whole way round, outside wall and infield both */
    standRing: true,
    /* The 500 runs 33 cars in 11 rows of three — the field size and the
       three-abreast rows are the event's signature, and a six-car grid on a
       2.5 mile oval looks like an empty car park. */
    grid: 33,
    gridCols: 3,
    playerStart: 'mid',
    /* faster, flatter, four on the floor — the oval never asks for a lift */
    music: 'speedway',
    control: INDY_CONTROL,
    corners: INDY_CORNERS
  },
  {
    id: 'brands-hatch-v1',
    geom: 'brands-hatch',   /* key into TRACK_BAKED in 12-trackdata.js */
    name: 'BRANDS HATCH',
    blurb: 'NARROW AND HILLY',
    laps: 4,
    /* the key is halfW — halfWidthM is read by nothing and would have left
       this narrow circuit at Silverstone's 14.4 m */
    halfW: 6.0,
    runoff: 6.0,
    /* darker and rollier, to match a lap spent going up and down */
    music: 'downland',
    control: BRANDS_CONTROL,
    corners: BRANDS_CORNERS
  }
];

function trackById(id) {
  for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i];
  return TRACKS[0];
}

/* Set from the active circuit when a Track is built. Kept as module globals
   rather than threaded through every call site because exactly one circuit is
   ever live at a time, and the physics reads these on the hot path. */
var HALF_W = 7.2;
var RUNOFF = 7.0;
var WALL_HALF = HALF_W + RUNOFF;
var VERGE = 46;          /* grass skirt */
var SAMPLES = 900;       /* ~6m per sample over a 5.5km lap */

var COL = {
  asphalt: srgb(0x9c9caa),
  asphaltDark: srgb(0x8a8a95),
  runoff: srgb(0xa8a4ae),
  grass: srgb(0x6f9b52),
  grassDark: srgb(0x5c8544),
  papaya: srgb(0xff8000),
  anthracite: srgb(0x1b1c22),
  cyan: srgb(0x4fe3e0)
};

function Track(def) {
  var i;
  def = def || TRACKS[0];
  this.def = def;
  this.id = def.id;
  this.name = def.name;
  this.laps = def.laps || 3;

  /* The physics reads these globally, so they must be set before anything
     below samples the circuit. */
  HALF_W = def.halfW || 7.2;
  RUNOFF = def.runoff || 7.0;
  /* Derived, so it has to be recomputed here too — left at its module-level
     value it would keep Silverstone's barrier line on a wider circuit, and the
     walls would sit inside the runoff. */
  WALL_HALF = HALF_W + RUNOFF;

  /* The centreline is baked data (12-trackdata.js, made by tools/bake-tracks.js
     from the control points above), so the samples cannot move if three.js is
     upgraded. Control rows were [x, z, y]; the baked arrays are x, y, z. */
  var baked = TRACK_BAKED[def.geom];
  /* The control points are still needed to place the corner names. Rows are
     [x, z, y] so the array reads like a map; Vector3 wants (x, y, z). */
  var control = def.control;
  var pts = [];
  for (i = 0; i < control.length; i++) {
    pts.push(new THREE.Vector3(control[i][0], control[i][2], control[i][1]));
  }
  this.n = SAMPLES;
  this.p = [];
  for (i = 0; i < this.n; i++) this.p.push(new THREE.Vector3(baked.x[i], baked.y[i], baked.z[i]));

  /* tangents, lateral normals, arc length */
  this.fwd = [];
  this.lat = [];
  this.cum = new Float32Array(this.n + 1);
  var up = new THREE.Vector3(0, 1, 0);
  for (i = 0; i < this.n; i++) {
    var a = this.p[i], b = this.p[(i + 1) % this.n];
    var t = new THREE.Vector3().subVectors(b, a);
    this.cum[i + 1] = this.cum[i] + t.length();
    t.normalize();
    this.fwd.push(t);
    this.lat.push(new THREE.Vector3().crossVectors(up, t).normalize());
  }
  this.length = this.cum[this.n];
  this.ds = this.length / this.n;

  /* signed curvature per sample, then smoothed */
  var curvRaw = new Float32Array(this.n);
  for (i = 0; i < this.n; i++) {
    var f0 = this.fwd[(i - 1 + this.n) % this.n], f1 = this.fwd[i];
    var cross = f0.z * f1.x - f0.x * f1.z;
    var dot = clamp(f0.x * f1.x + f0.z * f1.z, -1, 1);
    var ang = datan2(cross, dot);
    curvRaw[i] = ang / this.ds;
  }
  var cs = def.curvSmooth || [7, 2];
  this.curv = smoothLoop(curvRaw, cs[0], cs[1]);

  /* Banking follows curvature, capped. A road circuit gets a token 2.6 degrees
     of camber; a speedway needs its real figure, and because an oval's turns
     hold constant radius a high gain saturates at the cap through the whole
     turn and smoothLoop blends it out onto the straights — which is exactly
     the real banking profile. */
  var bankGain = def.bankGain || 14;
  var bankMax = def.bankMax || 0.046;
  var bankRaw = new Float32Array(this.n);
  /* SIGN — derive it, do not guess, because two of the three terms are
     counter-intuitive:

       lat = up X fwd. With three.js's frame (fwd = -Z, +X right, +Y up) that
       cross product is -X, so LATERAL OFFSET IS POSITIVE TO THE CAR'S LEFT,
       not its right. Every comment here used to claim the opposite.

       curv = atan2(f0.z*f1.x - f0.x*f1.z, ...) is positive when yaw increases,
       which swings fwd from +Z toward +X — a LEFT turn.

     So curv > 0 puts the inside of the corner at POSITIVE offset, and since
     pointAt() sets height to `off * tan(bank)`, lifting the OUTSIDE (negative
     off) needs tan(bank) < 0. Bank therefore opposes curvature.

     Getting this backwards banks every corner off-camber. It hides at
     Silverstone's 2.6 degrees and is unmissable at Indy's 9.2. */
  for (i = 0; i < this.n; i++) bankRaw[i] = clamp(-this.curv[i] * bankGain, -bankMax, bankMax);
  /* over the same short reach as the curvature where a circuit asks for it
     (Monaco), or the bank lags its quick bends and leans the wrong way */
  var bs = def.bankSmooth || [11, 2];
  this.bank = smoothLoop(bankRaw, bs[0], bs[1]);

  this.buildRacingLine();
  this.buildSpeedProfile();

  this.findStraights();
  this.mapCorners(pts);

  /* Timing line sits well down the longest straight, so the grid behind it is
     still on the straight rather than stacked up in the last corner. */
  var main = this.straights[0];
  this.startIndex = (main.start + Math.round(main.count * 0.62)) % this.n;
  /* A circuit traced from a map knows where its line really is: sample 0,
     the first control point. Monaco's longest straight is the run down from
     Casino, which is no place for a grid. */
  if (def.startAtFirstPoint) this.startIndex = 0;
  this.startS = this.cum[this.startIndex];

  /* DRS on the two longest straights, trimmed clear of the corners */
  this.drsZones = [];
  for (i = 0; i < Math.min(2, this.straights.length); i++) {
    var st = this.straights[i];
    this.drsZones.push([
      (st.start + Math.round(st.count * 0.18)) % this.n,
      (st.start + Math.round(st.count * 0.92)) % this.n
    ]);
  }
}

function smoothLoop(src, window, passes) {
  var n = src.length;
  var cur = src, out = null, p, i, k, sum, cnt;
  for (p = 0; p < passes; p++) {
    out = new Float32Array(n);
    for (i = 0; i < n; i++) {
      sum = 0; cnt = 0;
      for (k = -window; k <= window; k++) { sum += cur[(i + k + n * 4) % n]; cnt++; }
      out[i] = sum / cnt;
    }
    cur = out;
  }
  return cur;
}

/* Offset toward the apex, proportional to curvature, then smoothed so the
   line flows through linked corners instead of snapping side to side. */
Track.prototype.buildRacingLine = function () {
  var i, n = this.n;
  var off = new Float32Array(n);
  var maxOff = HALF_W - 2.0;
  for (i = 0; i < n; i++) {
    off[i] = clamp(this.curv[i] * 700, -maxOff, maxOff);
  }
  this.lineOff = smoothLoop(off, 14, 3);
};

/* Grip model, shared with the vehicle so the racing line is a speed the car
   can actually hold. Lateral capacity is a constant plus a downforce term
   that rises with the square of speed:
       aLat_max = GRIP_BASE + GRIP_DF * v^2
   Setting that equal to the demand v^2 * curvature and solving for v gives
   the cornering limit below. Let these two drift apart and the AI drives to
   a target it cannot reach, and quietly ploughs into the runoff.

   GRIP_MAX caps the whole thing at roughly 4.7g. Without a ceiling the
   downforce term outruns the demand and every corner solves as flat out. */
var GRIP_BASE = 26.0;
var GRIP_DF = 0.009;
var GRIP_MAX = 46.0;
var GRIP_SAFETY = 0.90;

var STEER_MARGIN = 0.8;   /* turn no tighter than 80% of the bend's radius */

function latCapacity(v) {
  var c = GRIP_BASE + v * v * GRIP_DF;
  return c < GRIP_MAX ? c : GRIP_MAX;
}

/* Cornering limit, then a backward pass so braking starts early enough,
   then a forward pass to cap acceleration. */
Track.prototype.buildSpeedProfile = function () {
  var n = this.n, i, pass;
  var A_BRK = 24.0, A_ACC = 14.0, VMAX = 92;
  var vMin = (this.def && this.def.vMin) || 20;
  var v = new Float32Array(n);
  for (i = 0; i < n; i++) {
    var k = Math.abs(this.curv[i]) + 1e-6;
    /* capacity is never above GRIP_MAX, so neither is the cornering speed */
    var lim = Math.sqrt(GRIP_MAX / k);
    var denom = k - GRIP_DF;
    if (denom > 1e-4) lim = Math.min(lim, Math.sqrt(GRIP_BASE / denom));
    v[i] = clamp(lim * GRIP_SAFETY, vMin, VMAX);
    /* The steering limit. Lock falls away with speed (Vehicle.step), so a
       tight enough bend cannot be turned at a speed the tyres would hold.
       Only Monaco's hairpins come near it; on the other circuits this cap is
       far above the grip one and changes nothing. STEER_MARGIN leaves room for
       the AI's own tracking error. */
    var rNeed = STEER_MARGIN / k;
    while (v[i] > vMin && WHEELBASE / dtan(0.60 / (1 + v[i] * 0.052)) > rNeed) v[i] -= 0.25;
  }
  for (pass = 0; pass < 3; pass++) {
    for (i = n - 1; i >= 0; i--) {
      var nx = v[(i + 1) % n];
      v[i] = Math.min(v[i], Math.sqrt(nx * nx + 2 * A_BRK * this.ds));
    }
    for (i = 0; i < n; i++) {
      var pv = v[(i - 1 + n) % n];
      v[i] = Math.min(v[i], Math.sqrt(pv * pv + 2 * A_ACC * this.ds));
    }
  }
  this.vTarget = v;
};

/* Longest runs of near-zero curvature, longest first. The start line, the
   grid and the DRS zones all place themselves off this, so the layout can
   change without hand-editing indices. */
Track.prototype.findStraights = function () {
  var n = this.n, i, THRESH = 0.0016;
  var seed = 0;
  for (i = 0; i < n; i++) { if (Math.abs(this.curv[i]) >= THRESH) { seed = i; break; } }

  var runs = [], start = -1, count = 0;
  for (i = 0; i < n; i++) {
    var idx = (seed + i) % n;
    if (Math.abs(this.curv[idx]) < THRESH) {
      if (start < 0) { start = idx; count = 0; }
      count++;
    } else if (start >= 0) {
      runs.push({ start: start, count: count, len: count * this.ds });
      start = -1;
    }
  }
  if (start >= 0) runs.push({ start: start, count: count, len: count * this.ds });

  runs.sort(function (a, b) { return b.len - a.len; });
  if (!runs.length) runs.push({ start: 0, count: Math.round(n * 0.1), len: n * 0.1 * this.ds });
  this.straights = runs;
};

/* Attach corner names to sample indices, and build a per-sample lookup so the
   HUD can name the corner you are in without searching. */
Track.prototype.mapCorners = function (controlPts) {
  var n = this.n, i, c;
  this.corners = [];
  this.cornerLabel = new Array(n);

  /* From the active circuit, not the module-level Silverstone list. */
  var names = (this.def && this.def.corners) || CORNER_NAMES;
  for (c = 0; c < names.length; c++) {
    var name = names[c][0];
    var cp = controlPts[names[c][1]];
    if (!cp) continue;                    /* index past the end of this circuit */
    var best = 0, bestD = Infinity;
    for (i = 0; i < n; i++) {
      var dx = this.p[i].x - cp.x, dz = this.p[i].z - cp.z;
      var d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = i; }
    }
    this.corners.push({ name: name, index: best });
    for (i = -26; i <= 14; i++) this.cornerLabel[(best + i + n * 2) % n] = name;
  }
};

/* --- queries ------------------------------------------------------------ */

Track.prototype.nearestIndex = function (x, z, hint) {
  var n = this.n, best = -1, bestD = Infinity, i, idx, dx, dz, d;
  if (hint == null) {
    for (i = 0; i < n; i += 4) {
      dx = x - this.p[i].x; dz = z - this.p[i].z;
      d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = i; }
    }
    hint = best;
    bestD = Infinity; best = -1;
  }
  for (i = -8; i <= 8; i++) {
    idx = (hint + i + n * 2) % n;
    dx = x - this.p[idx].x; dz = z - this.p[idx].z;
    d = dx * dx + dz * dz;
    if (d < bestD) { bestD = d; best = idx; }
  }
  return best;
};

/* Frame at a point: index, signed lateral offset, arc position, road height */
Track.prototype.frame = function (x, z, hint, out) {
  var i = this.nearestIndex(x, z, hint);
  var n = this.n;
  var p = this.p[i], f = this.fwd[i], l = this.lat[i];
  var dx = x - p.x, dz = z - p.z;
  var along = dx * f.x + dz * f.z;
  var lateral = dx * l.x + dz * l.z;
  /* THE REAL LENGTH OF THIS SEGMENT, not the average.

     `ds` is length/n, but the spline is sampled at uniform PARAMETER rather
     than uniform arc length, so segments vary — at Brands they run 3.09 m to
     5.43 m against a 4.34 m average, nearly 30% either way. Normalising the
     interpolation by `ds` therefore makes t reach 1 before the next sample on
     a short segment, and never reach it on a long one, so the height flat-
     lines and then snaps at every boundary.

     Flat circuits hide this completely: with every p.y at zero the lerp has
     nothing to get wrong. Brands climbs up to 0.626 m per segment and it
     showed up as the car shaking — 0.111 m RMS of pure frame-to-frame jitter
     in the car's vertical position, against a predicted 0.11 m worst case. */
  var seg = this.cum[i + 1] - this.cum[i];
  /* Step back to the segment we are actually ON.

     nearestIndex returns the nearest sample POINT, which flips to i+1 at the
     MIDPOINT of a segment — but everything below treats i as the segment
     START. So for the second half of every segment the nearest sample is
     ahead of the car, `along` comes out NEGATIVE, and t clamps to 0: the
     height stops interpolating and snaps to that sample's value.

     The old guard was `along < -seg`, which can never fire, because
     nearestIndex has already guaranteed |along| <= seg/2. The result was a
     jump of half a segment's climb at every single sample crossing — 0.4 m at
     Brands, once every five frames at racing speed. That is the shaking.

     `along < 0` is the correct test: it puts the car back on the segment
     whose start it has passed, so along lands in [0, seg] and t sweeps the
     full 0..1 continuously. */
  if (along > seg) { i = (i + 1) % n; p = this.p[i]; f = this.fwd[i]; l = this.lat[i]; dx = x - p.x; dz = z - p.z; along = dx * f.x + dz * f.z; lateral = dx * l.x + dz * l.z; seg = this.cum[i + 1] - this.cum[i]; }
  else if (along < 0) { i = (i - 1 + n) % n; p = this.p[i]; f = this.fwd[i]; l = this.lat[i]; dx = x - p.x; dz = z - p.z; along = dx * f.x + dz * f.z; lateral = dx * l.x + dz * l.z; seg = this.cum[i + 1] - this.cum[i]; }

  var t = clamp(along / seg, 0, 1);
  var nextY = this.p[(i + 1) % n].y;
  var y = lerp(p.y, nextY, t) + lateral * dtan(this.bank[i]);

  out.i = i;
  out.lateral = lateral;
  out.s = this.cum[i] + clamp(along, 0, seg);
  out.y = y;
  out.fwd = f;
  out.lat = l;
  return out;
};

Track.prototype.heightAt = function (x, z, hint) {
  var tmp = TMP_FRAME_B;
  this.frame(x, z, hint, tmp);
  /* same drop the mesh uses, so the car rides the surface you can see */
  return tmp.y - runoffDrop(tmp.lateral);
};

Track.prototype.pointAt = function (i, off, out) {
  var p = this.p[i], l = this.lat[i];
  out.set(p.x + l.x * off, p.y + off * dtan(this.bank[i]), p.z + l.z * off);
  return out;
};

var TMP_FRAME_B = { i: 0, lateral: 0, s: 0, y: 0, fwd: null, lat: null };

/* =========================================================================
   GEOMETRY
   Built straight into typed arrays. r128 ships no BufferGeometryUtils in the
   core build, and hand-rolling the ribbon is cheaper than merging anyway.
   ========================================================================= */

function RibbonBuilder() {
  this.pos = []; this.norm = []; this.uv = []; this.col = [];
}

RibbonBuilder.prototype.quad = function (a, b, c, d, uvs, color, colorB) {
  /* a,b,c,d counter-clockwise viewed from above */
  var n1 = triNormal(a, b, c), n2 = triNormal(a, c, d);
  this.tri(a, b, c, n1, uvs[0], uvs[1], uvs[2], color, colorB, colorB);
  this.tri(a, c, d, n2, uvs[0], uvs[2], uvs[3], color, colorB, color);
};

RibbonBuilder.prototype.tri = function (a, b, c, n, ua, ub, uc, ca, cb, cc) {
  var P = this.pos, N = this.norm, U = this.uv, C = this.col;
  P.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  N.push(n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z);
  U.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  cb = cb || ca; cc = cc || ca;
  C.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
};

RibbonBuilder.prototype.geometry = function () {
  var g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(this.norm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
  g.computeBoundingSphere();
  return g;
};

var _tn1 = new THREE.Vector3(), _tn2 = new THREE.Vector3(), _tn3 = new THREE.Vector3();
function triNormal(a, b, c) {
  _tn1.subVectors(b, a); _tn2.subVectors(c, a);
  _tn3.crossVectors(_tn1, _tn2).normalize();
  if (_tn3.lengthSq() < 0.5) _tn3.set(0, 1, 0);
  return _tn3.clone();
}

var _v = [];
function vec(x, y, z) { return new THREE.Vector3(x, y, z); }

/* How far the pavement beside the road may reach on each side, in metres past
   the barrier: skirt[0] is the -lat side, skirt[1] the +lat side. Only for a
   circuit with def.skirtClip (Monaco); every other circuit keeps the full
   VERGE everywhere and builds exactly as before.

   Monaco folds back on itself: from Sainte Devote the climb runs within 14 m
   of the harbour road, up to 41 m above it, and VERGE (46 m) of pavement on
   each side cut through the other road and its pavement. So the pavement
   stops where it comes nearer another part of the circuit than its own road,
   where it would cross the centre of a tight bend (and fold over itself),
   and at the water. A retaining wall drops from its edge to the town below
   (buildTrackMeshes), as on the real hill. */
function trackSkirt(track) {
  if (track.skirt) return track.skirt;
  var n = track.n, i, s, out = [new Float32Array(n), new Float32Array(n)];
  var monaco = track.id === 'monaco-gp-v2';
  for (i = 0; i < n; i++) {
    var p = track.p[i], l = track.lat[i];
    /* the side the bend turns to, and its radius */
    var pa = track.p[(i + n - 3) % n], pb = track.p[(i + 3) % n];
    var bendSide = ((pa.x + pb.x) * 0.5 - p.x) * l.x + ((pa.z + pb.z) * 0.5 - p.z) * l.z > 0 ? 1 : 0;
    var k = Math.abs(track.curv[i]);
    for (s = 0; s < 2; s++) {
      var sg = s ? 1 : -1, w = VERGE;
      if (s === bendSide && k > 1e-6) w = Math.min(w, Math.max(0, 0.85 / k - WALL_HALF));
      /* 0.5 m steps, not 2 m: where two roads come close the pavement
         stops halfway between them, and stopping a 2 m step short on each
         side left a trench between the two pavements down to the town
         ground, metres below (beside Monaco's start straight). */
      for (var off = WALL_HALF + 0.5; off <= WALL_HALF + w; off += 0.5) {
        var qx = p.x + l.x * sg * off, qz = p.z + l.z * sg * off;
        if (monaco && monacoInWater(qx, qz)) { w = off - 2 - WALL_HALF; break; }
        var own = off * off, other = Infinity;
        for (var j = 0; j < n; j++) {
          var dj = Math.abs(j - i); if (dj > n / 2) dj = n - dj;
          if (dj <= 12) continue;
          var dx = track.p[j].x - qx, dz = track.p[j].z - qz, d2 = dx * dx + dz * dz;
          if (d2 < other) other = d2;
        }
        if (other < own) { w = off - 0.5 - WALL_HALF; break; }
      }
      out[s][i] = Math.max(0, w);
    }
  }
  /* no spikes: each width is the least of its neighbours' */
  var sm = [new Float32Array(n), new Float32Array(n)];
  for (s = 0; s < 2; s++) for (i = 0; i < n; i++) {
    var m = Infinity;
    for (var d = -2; d <= 2; d++) m = Math.min(m, out[s][(i + d + n) % n]);
    sm[s][i] = m;
  }
  track.skirt = sm;
  /* Where the pavement stops short (at the bend's centre, or halfway to
     another road) it left a pit down to the town ground, metres below.
     skirtFill[s][i] is how far past the barrier a floor at pavement level
     carries on under it, out to another road's barrier, when that road is
     at much the same height; 0 where there is no floor. buildTrackMeshes
     lays it a little below the pavement, so the pavement covers it and it
     shows only in the gaps. */
  var fill = [new Float32Array(n), new Float32Array(n)];
  for (s = 0; s < 2; s++) for (i = 0; i < n; i++) {
    var have = sm[s][i];
    if (have >= VERGE - 0.5) continue;
    var fp = track.p[i], fl = track.lat[i], fsg = s ? 1 : -1, reach = 0;
    for (var fo = WALL_HALF + have + 0.5; fo <= WALL_HALF + VERGE; fo += 0.5) {
      var fx = fp.x + fl.x * fsg * fo, fz = fp.z + fl.z * fsg * fo;
      if (monaco && monacoInWater(fx, fz)) break;
      var near = Infinity, nj = -1;
      for (var fj = 0; fj < n; fj++) {
        var fd = Math.abs(fj - i); if (fd > n / 2) fd = n - fd;
        if (fd <= 12) continue;
        var ex = track.p[fj].x - fx, ez = track.p[fj].z - fz, e2 = ex * ex + ez * ez;
        if (e2 < near) { near = e2; nj = fj; }
      }
      if (nj >= 0 && Math.abs(track.p[nj].y - fp.y) > 1.5 && near < (VERGE + WALL_HALF) * (VERGE + WALL_HALF)) { reach = 0; break; }
      if (near < WALL_HALF * WALL_HALF) break;
      reach = fo;
    }
    fill[s][i] = reach > WALL_HALF + have ? reach : 0;
  }
  track.skirtFill = fill;
  return sm;
}

/* A strip whose outer edge is not the same at its two ends. */
function pushStripW(rb, track, i, i2, offA0, offB0, offA1, offB1, dy, v0, v1, color) {
  var a0 = edgeY(track, i, offA0, dy), b0 = edgeY(track, i, offB0, dy);
  var a1 = edgeY(track, i2, offA1, dy), b1 = edgeY(track, i2, offB1, dy);
  rb.quad(a0, a1, b1, b0, [[0, v0], [0, v1], [1, v1], [1, v0]], color);
}

/* A retaining wall from the pavement's edge down to the town ground (-10 m,
   the city ground plane in buildScenery), facing away from the road. */
var RETAIN_C = srgb(0x9a8f84);
function pushRetain(rb, track, i, i2, off0, off1, v0, v1) {
  var t0 = edgeY(track, i, off0, -0.55), t1 = edgeY(track, i2, off1, -0.55);
  if (t0.y < -9.7 && t1.y < -9.7) return;
  var b0 = t0.clone(), b1 = t1.clone(); b0.y = -10; b1.y = -10;
  var h0 = (t0.y + 10) * 0.35, h1 = (t1.y + 10) * 0.35;
  if (off0 > 0) rb.quad(b1, b0, t0, t1, [[1, v1 + h1], [0, v0 + h0], [0, v0], [1, v1]], RETAIN_C);
  else rb.quad(b0, b1, t1, t0, [[0, v0 + h0], [1, v1 + h1], [1, v1], [0, v0]], RETAIN_C);
}

function buildTrackMeshes(track, scene) {
  var n = track.n, i, j;
  var road = new RibbonBuilder();
  var runoff = new RibbonBuilder();
  var kerb = new RibbonBuilder();
  var grass = new RibbonBuilder();
  var wall = new RibbonBuilder();
  var line = new RibbonBuilder();
  /* the road under Monaco's tunnel roof, built apart so it stays dry in rain */
  var roadD = new RibbonBuilder(), runoffD = new RibbonBuilder(), kerbD = new RibbonBuilder(), lineD = new RibbonBuilder();
  var tunDry = track.def.tunnel;

  var vAccum = 0;

  for (i = 0; i < n; i++) {
    var i2 = (i + 1) % n;
    var segLen = track.ds;
    var v0 = vAccum / 8, v1 = (vAccum + segLen) / 8;
    vAccum += segLen;
    var dry = !!tunDry && i * track.ds >= tunDry[0] && i * track.ds < tunDry[1];

    var a0 = edge(track, i, -HALF_W), b0 = edge(track, i, HALF_W);
    var a1 = edge(track, i2, -HALF_W), b1 = edge(track, i2, HALF_W);

    /* racing surface — slight per-segment value shift keeps the flat shading
       from reading as one dead sheet at distance */
    var shade = (i % 7 === 0) ? COL.asphaltDark : COL.asphalt;
    (dry ? roadD : road).quad(a0, a1, b1, b0, [[0, v0], [0, v1], [1, v1], [1, v0]], shade);

    /* white track-limit lines, inset from the kerb */
    var wl = 0.28;
    pushStrip(dry ? lineD : line, track, i, i2, HALF_W - 0.55, HALF_W - 0.55 + wl, 0.012, v0, v1, WHITE_C);
    pushStrip(dry ? lineD : line, track, i, i2, -HALF_W + 0.55 - wl, -HALF_W + 0.55, 0.012, v0, v1, WHITE_C);

    /* kerbs only where the corner actually is */
    var k = track.curv[i];
    if (Math.abs(k) > 0.0026) {
      var innerSide = k > 0 ? 1 : -1;
      var kA = innerSide * HALF_W, kB = innerSide * (HALF_W + 1.6);
      pushStrip(dry ? kerbD : kerb, track, i, i2, Math.min(kA, kB), Math.max(kA, kB), 0.055, vAccum / 3, (vAccum + segLen) / 3, WHITE_C);
    }

    /* sealed runoff both sides */
    pushStrip(dry ? runoffD : runoff, track, i, i2, HALF_W, WALL_HALF, -0.05, v0, v1, COL.runoff);
    pushStrip(dry ? runoffD : runoff, track, i, i2, -WALL_HALF, -HALF_W, -0.05, v0, v1, COL.runoff);

    /* grass or city street pavement skirt */
    if (track.def.skirtClip) {
      var cityPave = (i % 2 === 0) ? srgb(0xc4ab97) : srgb(0xb39c89);
      var sk = trackSkirt(track);
      var wL0 = WALL_HALF + sk[0][i], wL1 = WALL_HALF + sk[0][i2];
      var wR0 = WALL_HALF + sk[1][i], wR1 = WALL_HALF + sk[1][i2];
      pushStripW(grass, track, i, i2, WALL_HALF, wR0, WALL_HALF, wR1, -0.55, v0 * 0.35, v1 * 0.35, cityPave);
      pushStripW(grass, track, i, i2, -wL0, -WALL_HALF, -wL1, -WALL_HALF, -0.55, v0 * 0.35, v1 * 0.35, cityPave);
      pushRetain(grass, track, i, i2, wR0, wR1, v0 * 0.35, v1 * 0.35);
      pushRetain(grass, track, i, i2, -wL0, -wL1, v0 * 0.35, v1 * 0.35);
      /* the floor under the pavement's gaps (skirtFill in trackSkirt) */
      var sf = track.skirtFill;
      for (var fs = 0; fs < 2; fs++) {
        var r0 = sf[fs][i], r1 = sf[fs][i2];
        if (!r0 || !r1) continue;
        var e0w = WALL_HALF + sk[fs][i] - 0.3, e1w = WALL_HALF + sk[fs][i2] - 0.3;
        if (fs) pushStripW(grass, track, i, i2, e0w, r0, e1w, r1, -0.62, v0 * 0.35, v1 * 0.35, cityPave);
        else pushStripW(grass, track, i, i2, -r0, -e0w, -r1, -e1w, -0.62, v0 * 0.35, v1 * 0.35, cityPave);
      }
    } else if (track.id === 'monaco-gp-v2' || track.def.city) {
      var cityPavement = (i % 2 === 0) ? srgb(0xc4ab97) : srgb(0xb39c89);
      pushStrip(grass, track, i, i2, WALL_HALF, WALL_HALF + VERGE, -0.55, v0 * 0.35, v1 * 0.35, cityPavement);
      pushStrip(grass, track, i, i2, -(WALL_HALF + VERGE), -WALL_HALF, -0.55, v0 * 0.35, v1 * 0.35, cityPavement);
    } else {
      var gShade = (i % 5 === 0) ? COL.grassDark : COL.grass;
      pushStrip(grass, track, i, i2, WALL_HALF, WALL_HALF + VERGE, -0.55, v0 * 0.35, v1 * 0.35, gShade);
      pushStrip(grass, track, i, i2, -(WALL_HALF + VERGE), -WALL_HALF, -0.55, v0 * 0.35, v1 * 0.35, gShade);
    }

    /* barrier walls */
    pushWall(wall, track, i, i2, WALL_HALF, 1.25, vAccum);
    pushWall(wall, track, i, i2, -WALL_HALF, 1.25, vAccum);
  }

  var group = new THREE.Group();

  /* `wet` says what each surface becomes in rain (WET in 34-weather.js);
     nothing reads it in any other weather */
  var roadMesh = new THREE.Mesh(road.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makeAsphaltTex(), 1, 1), vertexColors: true, roughness: 0.92, metalness: 0.0 }));
  roadMesh.userData.wet = 'road';
  group.add(roadMesh);
  var runoffMesh = new THREE.Mesh(runoff.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makeRunoffTex(), 1, 1), vertexColors: true, roughness: 0.95, metalness: 0.0 }));
  runoffMesh.userData.wet = 'runoff';
  group.add(runoffMesh);
  
  /* Monaco and any circuit marked as a city are paved to the walls; in rain
     that paving goes wet with the road (see 34-weather.js). */
  var cityGround = track.id === 'monaco-gp-v2' || !!track.def.city;
  var grassTexCanvas = cityGround ? makeCityGroundTex() : makeGrassTex();
  var grassMesh = new THREE.Mesh(grass.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(grassTexCanvas, 6, 1), vertexColors: true, roughness: 1.0, metalness: 0.0 }));
  if (cityGround) grassMesh.userData.wet = 'pavement';
  group.add(grassMesh);

  var kerbMesh = new THREE.Mesh(kerb.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makeKerbTex(), 1, 1, true), vertexColors: true, roughness: 0.72, metalness: 0.0 }));
  kerbMesh.userData.wet = 'kerb';
  group.add(kerbMesh);
  group.add(new THREE.Mesh(wall.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makeWallTex(), 1, 1), vertexColors: true, roughness: 0.55, metalness: 0.35 })));
  var lineMesh = new THREE.Mesh(line.geometry(), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.85, metalness: 0.0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
  }));
  lineMesh.userData.wet = 'line';
  group.add(lineMesh);
  /* the same surfaces under the tunnel roof: their own materials, never wet */
  var dryParts = [[roadD, roadMesh], [runoffD, runoffMesh], [kerbD, kerbMesh], [lineD, lineMesh]];
  for (var dp = 0; dp < dryParts.length; dp++) {
    if (!dryParts[dp][0].pos.length) continue;
    group.add(new THREE.Mesh(dryParts[dp][0].geometry(), dryParts[dp][1].material.clone()));
  }

  /* receiveShadow is PER MESH — setting it on the Group does nothing, three.js
     never walks the tree for it. The road, kerbs, runoff and grass all take
     shadows; none of them casts one. */
  group.traverse(function (o) { if (o.isMesh) o.receiveShadow = true; });
  scene.add(group);
  return group;
}

var WHITE_C = new THREE.Color(0xffffff);

function edge(track, i, off) {
  var p = track.p[i], l = track.lat[i];
  return vec(p.x + l.x * off, p.y + off * dtan(track.bank[i]), p.z + l.z * off);
}

/* The runoff sits below the racing surface, so dropping a wheel off the road
   is felt as well as seen.

   THIS MUST BE APPLIED TO THE MESH AND TO heightAt ALIKE. It used to live only
   in heightAt, so the car drove along a surface up to half a metre below the
   one on screen — which reads exactly as sinking into the gravel. */
function runoffDrop(off) {
  var a = Math.abs(off);
  return a > HALF_W ? Math.min((a - HALF_W) * 0.05, 0.5) : 0;
}

/* Ground height at a lateral offset from sample i.

   Anything standing beside the circuit must be placed with this rather than
   with p.y. p.y is the height on the CENTRELINE, and on a banked circuit the
   verge is nowhere near it: at Indy's 9.2 degrees the apron where the corner
   boards stand is 3.5 m above the centreline, so a board pinned to p.y is
   buried up to its lettering and its legs never surface. */
function groundY(track, i, off) {
  return track.p[i].y + off * dtan(track.bank[i]) - runoffDrop(off);
}

function edgeY(track, i, off, dy) {
  var p = track.p[i], l = track.lat[i];
  return vec(p.x + l.x * off, groundY(track, i, off) + dy, p.z + l.z * off);
}

function pushStrip(rb, track, i, i2, offA, offB, dy, v0, v1, color) {
  var a0 = edgeY(track, i, offA, dy), b0 = edgeY(track, i, offB, dy);
  var a1 = edgeY(track, i2, offA, dy), b1 = edgeY(track, i2, offB, dy);
  rb.quad(a0, a1, b1, b0, [[0, v0], [0, v1], [1, v1], [1, v0]], color);
}

function pushWall(rb, track, i, i2, off, h, vAcc) {
  var inward = off > 0 ? -1 : 1;
  var base0 = edgeY(track, i, off, -0.05), base1 = edgeY(track, i2, off, -0.05);
  var top0 = edgeY(track, i, off, h), top1 = edgeY(track, i2, off, h);
  var u0 = vAcc / 12, u1 = (vAcc + track.ds) / 12;
  /* WINDING. quad(a,b,c,d) winds a->b->c, so its normal is (b-a) x (c-a).
     Both faces here span fwd*ds and up*h, which makes the normal +/-lat and
     nothing else — the side of the track the wall sits on does not enter into
     it, only the vertex order does. These two branches were swapped, so BOTH
     barriers faced away from the circuit and were culled by the FrontSide
     material: solid to drive into, invisible to look at. Only the 0.35 m cap
     strip below, which winds to +up, was ever drawn. */
  if (inward > 0) rb.quad(base1, base0, top0, top1, [[u1, 1], [u0, 1], [u0, 0], [u1, 0]], WHITE_C);
  else rb.quad(base0, base1, top1, top0, [[u0, 1], [u1, 1], [u1, 0], [u0, 0]], WHITE_C);
  /* capping strip so the wall reads as solid from a chase camera */
  var capIn0 = edgeY(track, i, off + inward * 0.35, h), capIn1 = edgeY(track, i2, off + inward * 0.35, h);
  if (inward > 0) rb.quad(top0, top1, capIn1, capIn0, [[u0, 0], [u1, 0], [u1, 0.2], [u0, 0.2]], WHITE_C);
  else rb.quad(capIn0, capIn1, top1, top0, [[u0, 0.2], [u1, 0.2], [u1, 0], [u0, 0]], WHITE_C);
  /* THE BACK AND THE TOP. The face above is one sheet that only the track
     side draws, so from behind it was not there at all: on Monaco, where the
     other leg of the road or the pavement looks straight at the back of a
     barrier, the road showed through it as a hole. So the barrier is given
     a back, WALL_BACK further out, reaching down 0.55 m to the level of the
     pavement behind it (which is laid 0.5 m below the runoff), and a top
     closing the two. The face the driver sees does not change. */
  var out = -inward;
  var bb0 = edgeY(track, i, off + out * WALL_BACK, -0.55), bb1 = edgeY(track, i2, off + out * WALL_BACK, -0.55);
  var bt0 = edgeY(track, i, off + out * WALL_BACK, h), bt1 = edgeY(track, i2, off + out * WALL_BACK, h);
  if (inward > 0) rb.quad(bb0, bb1, bt1, bt0, [[u0, 1], [u1, 1], [u1, 0], [u0, 0]], WHITE_C);
  else rb.quad(bb1, bb0, bt0, bt1, [[u1, 1], [u0, 1], [u0, 0], [u1, 0]], WHITE_C);
  if (inward > 0) rb.quad(bt0, bt1, top1, top0, [[u0, 0], [u1, 0], [u1, 0.2], [u0, 0.2]], WHITE_C);
  else rb.quad(top0, top1, bt1, bt0, [[u0, 0.2], [u1, 0.2], [u1, 0], [u0, 0]], WHITE_C);
}
var WALL_BACK = 0.3;

/* True when (x, z) is further than r from the centre line of every stretch
   of road, the far legs included, not only the one beside it. */
/* How far (x, z) is from the nearest point of the centreline. */
function roadDistance(track, x, z) {
  var best = Infinity;
  for (var j = 0; j < track.n; j++) {
    var dx = x - track.p[j].x, dz = z - track.p[j].z;
    best = Math.min(best, dx * dx + dz * dz);
  }
  return Math.sqrt(best);
}

function roadClear(track, x, z, r) {
  for (var j = 0; j < track.n; j++) {
    var dx = x - track.p[j].x, dz = z - track.p[j].z;
    if (dx * dx + dz * dz < r * r) return false;
  }
  return true;
}

/* A corner board on a street circuit, where the barrier stands at the road's
   edge (RUNOFF < 3). The usual board stands square to the road 3.6 m past
   the barrier, which a wide runoff has room for; at Monaco a board as wide
   as "FAIRMONT HAIRPIN" reached right across the road, and seen from the
   other leg of the hairpin it showed its mirrored back. So here the board
   runs ALONG the road just behind the barrier, its lettered face to the
   track, its back closed by a dark panel, on two posts at its ends.

   Its place is searched for: 24 samples before the corner first, as the
   usual board, then nearer and further, the outside of the bend before the
   inside. A place is taken only if every point of the board and its posts
   is further than the barrier's back from EVERY stretch of road, not only
   the one it stands beside, and out of the water. A corner with no such
   place gets no board rather than one over the road. Uses no random draw,
   so nothing laid after it moves. */
/* the board's lower edge above the foot of its posts (which stand 0.5 m
   below the road edge): clear of the catch fence's lean, about 5.2 m up,
   and the quay stands' back rows, about 5.4 m, which hid half of La
   Rascasse and the Nouvelle Chicane from the car at the old 2.2 m */
var SIGN_LIFT = 6.2;
var SIGN_TURNS = [0.61, 0.44, 0.26, 0];   /* 35, 25, 15 and 0 degrees */
function placeStreetSign(track, scene, corner, signTex, standMat) {
  var n = track.n;
  var h = 1.7, w = Math.min(h * signTex.image.width / signTex.image.height, 11);
  var setBack = WALL_HALF + WALL_BACK + 0.7;
  var clear = WALL_HALF + WALL_BACK + 0.2;
  var outside = track.curv[corner.index] > 0 ? -1 : 1;
  var tries = [24, 20, 28, 16, 32, 12, 36, 8];
  for (var sideK = 0; sideK < 2; sideK++) {
    var side = sideK === 0 ? outside : -outside;
    for (var k = 0; k < tries.length; k++) {
      var si = (corner.index - tries[k] + n) % n;
      if (track.def.tunnel && si > track.def.tunnel[0] / track.ds - 10 && si < track.def.tunnel[1] / track.ds + 5) continue;
      var p = track.p[si], l = track.lat[si], f = track.fwd[si];
      /* turned toward the oncoming car where there is room, so it can be
         read on the approach: the end further down the road stays behind
         the barrier and the near end swings out */
      for (var ai = 0; ai < SIGN_TURNS.length; ai++) {
        var sa = dsin(SIGN_TURNS[ai]), ca = dcos(SIGN_TURNS[ai]);
        var nx = -side * l.x * ca - f.x * sa, nz = -side * l.z * ca - f.z * sa;
        var ax = f.x * ca - side * l.x * sa, az = f.z * ca - side * l.z * sa;
        var out = setBack + sa * w / 2;
        var cx = p.x + l.x * side * out, cz = p.z + l.z * side * out;
        var ok = true;
        for (var q = -1; q <= 1 && ok; q += 0.25) {
          var x = cx + ax * q * (w / 2 + 0.3), z = cz + az * q * (w / 2 + 0.3);
          if (track.id === 'monaco-gp-v2' && monacoInWater(x, z)) ok = false;
          else if (!roadClear(track, x, z, clear)) ok = false;
        }
        if (!ok) continue;
        var y = groundY(track, si, side * WALL_HALF) - 0.5;
        var yaw = datan2(nx, nz);
        var face = wideShadow(new THREE.Mesh(new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ map: signTex })), true, false);
        face.position.set(cx, y + SIGN_LIFT + h / 2, cz);
        face.rotation.y = yaw;
        scene.add(face);
        var back = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, h + 0.2, 0.12), standMat), true, false);
        back.position.set(cx - nx * 0.08, y + SIGN_LIFT + h / 2, cz - nz * 0.08);
        back.rotation.y = yaw;
        scene.add(back);
        /* lettered on the back as well, the right way round, for the boards
           that a leg of road further on approaches from behind */
        var rear = wideShadow(new THREE.Mesh(new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ map: signTex })), true, false);
        rear.position.set(cx - nx * 0.15, y + SIGN_LIFT + h / 2, cz - nz * 0.15);
        rear.rotation.y = yaw + Math.PI;
        scene.add(rear);
        for (var e = -1; e <= 1; e += 2) {
          var post = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(0.22, SIGN_LIFT + h, 0.22), standMat), true, false);
          post.position.set(cx + ax * e * (w / 2 - 0.3) - nx * 0.2, y + (SIGN_LIFT + h) / 2, cz + az * e * (w / 2 - 0.3) - nz * 0.2);
          scene.add(post);
        }
        /* kept clear by the street fronts and palms built after it
           (monacoLandmarkPlan): one stood in front of the Fairmont Hairpin
           board, a palm in front of the Nouvelle Chicane's */
        (track.signSpots = track.signSpots || []).push({ x: cx, z: cz, r: w / 2 + 1, k: si, s: side > 0 ? 1 : 0 });
        return true;
      }
    }
  }
  return false;
}

/* Marks a mesh that joins the shadows only in a tier that has them across
   the whole view. castShadow and receiveShadow themselves are left alone
   here: Modern's one map reaches 70 m from the player and these meshes have
   never been in it. Game.applyShadowMode reads the mark and sets the two
   flags when such a tier comes on, and clears them when it goes. Meshes
   that already cast or receive in Modern (the trees, the ground) set their
   flags directly and carry no mark. */
function wideShadow(mesh, cast, receive) {
  mesh.userData.wideShadow = { cast: !!cast, receive: !!receive };
  return mesh;
}

/* A speedway is not dotted with grandstands, it is enclosed by them, so a
   circuit can ask for `standRing` and get unbroken terracing round the whole
   lap on BOTH sides — the outside wall and the infield.

   Built as one closed strip per side rather than a stand mesh every few
   metres: at Indy that is roughly 160 objects collapsed into four, which
   matters because every one of them would otherwise be its own draw call.

   The rake matches the individual stands — the face climbs away from the
   circuit so its normal points up and inward, toward the racing. */
function buildStandRing(scene, track, crowdMat) {
  var n = track.n;
  var rnd = mulberry32(12345);
  var STEP = 4;                     /* one quad per 4 samples is ample here */
  var Y0 = 1.4, Y1 = 15.0;
  /* The two sides are NOT symmetrical. Perimeter terracing crowds the wall,
     but infield terracing at the same offset sits square in the driver's eye
     line all the way round — it has to go back across the apron, which is
     also where it really is. lat is the car's LEFT and this oval runs
     anti-clockwise, so side +1 is the infield.

     The perimeter figure also has to clear the corner boards, which stand at
     WALL_HALF + 3.6. At WALL_HALF + 6 the terracing rose barely two metres
     behind them, so a dark board landed against the stand's dark base and
     stopped reading. WALL_HALF + 14 leaves ten metres of grass behind every
     board, which is also roughly where the apron, wall and fence put the
     first row on a real speedway.

     Both figures must also stay inside the grass skirt, which only reaches
     WALL_HALF + VERGE (46). Past that there is no ground mesh at all, so a
     ring placed further out stands on nothing — the infield bank at + 52 was
     hanging over the void with groundY extrapolating the banking 8 m below
     the centreline. Outer spans 14 to 37 with its roof, infield 22 to 45. */
  var OFFSETS = { '1': WALL_HALF + 22, '-1': WALL_HALF + 14 };
  /* 44 m per tile, matching PlaneGeometry(44, ...) on the single stands, so
     the crowd is the same density everywhere on the circuit. */
  var TILE = 44;
  var roofMat = new THREE.MeshStandardMaterial({ color: COL.papaya, side: THREE.DoubleSide, roughness: 0.48, metalness: 0.15 });

  for (var side = 1; side >= -1; side -= 2) {
    var near = OFFSETS[String(side)], far = near + 19;
    var strips = [
      { pos: [], uv: [], idx: [], near: near, far: far, y0: Y0, y1: Y1, mat: crowdMat },
      { pos: [], uv: [], idx: [], near: far - 1, far: far + 4, y0: Y1 + 0.9, y1: Y1 + 1.4, mat: roofMat }
    ];
    var run = 0, cols = 0;

    /* k runs to n inclusive so the last quad closes back onto sample 0 */
    for (var k = 0; k <= n; k += STEP) {
      var i = k % n;
      var p = track.p[i], l = track.lat[i];
      if (k > 0) run += track.ds * STEP;
      var u = run / TILE;
      for (var t = 0; t < 2; t++) {
        var st = strips[t];
        st.pos.push(p.x + l.x * side * st.near, groundY(track, i, side * st.near) + st.y0, p.z + l.z * side * st.near);
        st.pos.push(p.x + l.x * side * st.far, groundY(track, i, side * st.far) + st.y1, p.z + l.z * side * st.far);
        st.uv.push(u, 0, u, 1);
      }
      cols++;
    }

    for (var c = 0; c < cols - 1; c++) {
      var a = c * 2;
      for (var s2 = 0; s2 < 2; s2++) {
        strips[s2].idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }

    for (var g = 0; g < 2; g++) {
      var sg = strips[g];
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(sg.pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(sg.uv, 2));
      geo.setIndex(sg.idx);
      geo.computeVertexNormals();
      /* the raked crowd face stands on nothing, so it is the face itself that
         casts the stand's shadow; it also receives (the roof's) */
      scene.add(wideShadow(new THREE.Mesh(geo, sg.mat), true, g === 0));
    }
  }
}

/* =========================================================================
   FURNITURE — gantry, grandstands, trees, boards, sky
   ========================================================================= */

function buildStartGantry(track, scene) {
  var idx = track.startIndex;
  var g = new THREE.Group();
  var mid = track.p[idx], lat = track.lat[idx], fwd = track.fwd[idx];
  var yaw = datan2(fwd.x, fwd.z);

  var darkMat = new THREE.MeshStandardMaterial({ color: srgb(0x24252c), roughness: 0.52, metalness: 0.45 });
  var papMat = new THREE.MeshStandardMaterial({ color: COL.papaya, roughness: 0.45, metalness: 0.2 });

  var pillarGeo = new THREE.BoxGeometry(1.1, 8.4, 1.1);
  for (var s = -1; s <= 1; s += 2) {
    var pillar = wideShadow(new THREE.Mesh(pillarGeo, darkMat), true, false);
    pillar.position.set(mid.x + lat.x * s * (WALL_HALF + 1.2), groundY(track, idx, s * (WALL_HALF + 1.2)) + 4.2, mid.z + lat.z * s * (WALL_HALF + 1.2));
    g.add(pillar);
  }

  
    var beam = wideShadow(new THREE.Mesh(new THREE.BoxGeometry((WALL_HALF + 1.8) * 2, 1.9, 1.3), darkMat), true, false);
    beam.position.set(mid.x, mid.y + 8.0, mid.z);
    beam.rotation.y = yaw;
    g.add(beam);
    var gpName = track.id === 'monaco-gp-v2' ? 'MONACO GP' : 'PAPAYA GP';
    var bannerTex = texFromCanvas(makeCheckeredBannerTex(gpName, '#ff8000', '#1b1c22', '#ffffff'), 1, 1, true);
    var banner = new THREE.Mesh(new THREE.PlaneGeometry((WALL_HALF + 1.5) * 2, 2.6),
      new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide, fog: false }));
    banner.position.set(mid.x, mid.y + 6.4, mid.z);
    /* spans the track, lettered face turned back toward the approach */
    banner.rotation.y = yaw + Math.PI;
    wideShadow(banner, true, false);
    g.add(banner);
  

  /* five-light start gantry — the actual F1 ritual, and the game's clock */
  var lights = [];
  var offGeo = new THREE.BoxGeometry(1.5, 1.5, 0.6);
  for (var i = 0; i < 5; i++) {
    var t = (i - 2) * 3.2;
    var m = new THREE.Mesh(offGeo, new THREE.MeshBasicMaterial({ color: 0x2a1a18, fog: false }));
    m.position.set(mid.x + lat.x * t, groundY(track, idx, t) + 7.2, mid.z + lat.z * t);
    m.rotation.y = yaw + Math.PI / 2;
    g.add(m);
    lights.push(m);
  }

  /* start line */
  var lineTex = texFromCanvas(makeStartLineTex(), 8, 1, true);
  var startLine = new THREE.Mesh(new THREE.PlaneGeometry(HALF_W * 2, 2.2),
    new THREE.MeshStandardMaterial({ map: lineTex, roughness: 0.8, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  startLine.rotation.x = -Math.PI / 2;
  /* +yaw, not -yaw. Laid flat by rotation.x = -PI/2 under the default XYZ
     order, a NEGATIVE z mirrors the heading instead of rotating it, so the
     span only lands across the road at cardinal headings. Every circuit here
     happens to start near one, which hid it — Silverstone was out by 1.4
     degrees on a straight 0.7 degrees off axis, exactly the 2x that a
     reflection gives. */
  startLine.rotation.z = yaw;
  startLine.position.set(mid.x, mid.y + 0.02, mid.z);
  /* part of the road as far as a shadow is concerned */
  wideShadow(startLine, false, true);
  g.add(startLine);

  scene.add(g);
  return { group: g, lights: lights, papMat: papMat };
}

function buildScenery(track, scene) {
  var rnd = mulberry32(20240);
  var n = track.n;
  var rnd = mulberry32(12345);
  var i;

  /* grandstands and pit buildings clustered around the start line */
  var crowdTex = texFromCanvas(makeCrowdTex(), 3, 1);
  var standMat = new THREE.MeshStandardMaterial({ color: srgb(0x33353f), roughness: 0.82, metalness: 0.1 });
  var crowdMat = new THREE.MeshStandardMaterial({ map: crowdTex, side: THREE.DoubleSide, roughness: 1.0, metalness: 0.0 });
  var roofMat = new THREE.MeshStandardMaterial({ color: COL.papaya, roughness: 0.45, metalness: 0.2 });
  var pitMat = new THREE.MeshStandardMaterial({ map: texFromCanvas(makePitwallTex(), 4, 1, true),  });

  /* Stands stand back far enough to frame the straight instead of walling it
     in, and the terracing is dark so the crowd is what actually reads.

     A `standRing` circuit skips these entirely — the ring already covers the
     start line, and leaving both in would bury five stands inside it. */
  var ringed = !!track.def.standRing;
  if (ringed) buildStandRing(scene, track, crowdMat);
  for (var s = 0; !ringed && track.id !== 'monaco-gp-v2' && s < 5; s++) {
    var idx = (track.startIndex - 12 + s * 9 + n) % n;
    var side = s % 2 === 0 ? 1 : -1;
    var p = track.p[idx], l = track.lat[idx], f = track.fwd[idx];
    var yaw = datan2(f.x, f.z);
    var dist = WALL_HALF + 20;
    var facing = yaw + (side > 0 ? -Math.PI / 2 : Math.PI / 2);

    var base = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(46, 8, 15), standMat), true, true);
    base.position.set(p.x + l.x * side * dist, groundY(track, idx, side * dist) + 3.2, p.z + l.z * side * dist);
    /* -PI/2 turns the 46 m span ALONG the track. BoxGeometry puts that span
       on local X, and rotation.y = yaw alone sends local X to lat — across
       the road — so the shell sat crosswise under a crowd panel that runs
       lengthwise, protruding 22 m from each end of a 15 m deep box. */
    base.rotation.y = yaw - Math.PI / 2;
    scene.add(base);

    var cd = dist - 8.2;
    /* the face receives (the roof shades the back rows); the shell behind it
       casts the stand's shadow */
    var crowd = wideShadow(new THREE.Mesh(new THREE.PlaneGeometry(44, 10.5), crowdMat), false, true);
    crowd.position.set(p.x + l.x * side * cd, groundY(track, idx, side * cd) + 5.4, p.z + l.z * side * cd);
    crowd.rotation.order = 'YXZ';
    crowd.rotation.y = facing;
    /* NEGATIVE. With order YXZ the world normal is
       (cos x * sin y, -sin x, cos x * cos y), so a POSITIVE rotation.x drives
       the normal's y below zero — the seating face tilts down and leans in
       over the track, which reads as a stand built back-to-front. A real rake
       climbs away from the circuit: back rows higher and further out, normal
       pointing up and inward. */
    crowd.rotation.x = -0.42;
    scene.add(crowd);

    var roof = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(48, 0.7, 17), roofMat), true, false);
    roof.position.set(p.x + l.x * side * (dist + 1.5), groundY(track, idx, side * (dist + 1.5)) + 11.2, p.z + l.z * side * (dist + 1.5));
    roof.rotation.y = yaw - Math.PI / 2;   /* same 90 degrees as the base */
    scene.add(roof);

    for (var pil = -1; pil <= 1; pil += 2) {
      var post = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(1, 12, 1), standMat), true, false);
      post.position.set(
        p.x + l.x * side * (dist + 7) + f.x * pil * 21,
        groundY(track, idx, side * (dist + 7)) + 5.6,
        p.z + l.z * side * (dist + 7) + f.z * pil * 21
      );
      scene.add(post);
    }
  }

  /* pit wall boards along the main straight */
  for (i = 0; i < 10; i++) {
    var pi = (track.startIndex - 20 + i * 4 + n) % n;
    var pp = track.p[pi], pl = track.lat[pi], pf = track.fwd[pi];
    /* On a street circuit another stretch of road can pass right behind
       the pit wall (Monaco's Tabac runs 18 m from the start), and an 11 m
       board there stood at that road's barrier, square to it. Such a board
       is left out; the rest stand where they always have. */
    if (RUNOFF < 3) {
      var bx = pp.x + pl.x * (WALL_HALF + 2.6), bz = pp.z + pl.z * (WALL_HALF + 2.6), roomy = true;
      for (var bq = -1; bq <= 1 && roomy; bq += 0.5) roomy = roadClear(track, bx + pf.x * bq * 5.5, bz + pf.z * bq * 5.5, WALL_HALF + 2.0);
      if (!roomy) continue;
    }
    var board = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(11, 2.0, 0.4), pitMat), true, false);
    board.position.set(pp.x + pl.x * (WALL_HALF + 2.6), groundY(track, pi, WALL_HALF + 2.6) + 1.6, pp.z + pl.z * (WALL_HALF + 2.6));
    /* -PI/2 runs the board along the track and turns its lettered face inward */
    board.rotation.y = datan2(pf.x, pf.z) - Math.PI / 2;
    scene.add(board);
  }

  /* Named corner boards on the approach — papaya on anthracite, legible at
     this resolution, and they tell you which corner you're arriving at. */
  for (var ci = 0; ci < track.corners.length; ci++) {
    var corner = track.corners[ci];
    var si = (corner.index - 24 + n) % n;
    var sp = track.p[si], sl = track.lat[si], sf = track.fwd[si];
    var sideS = track.curv[corner.index] > 0 ? -1 : 1;   /* outside of the bend */
    if (track.def.tunnel && si > track.def.tunnel[0] / track.ds - 10 && si < track.def.tunnel[1] / track.ds + 5) continue; /* skip signs in tunnel */
    
    var signTex = texFromCanvas(makeSignTex(corner.name, '#1b1c22', '#ff8000', '#ff8000'), 1, 1, true);
    if (RUNOFF < 3) { placeStreetSign(track, scene, corner, signTex, standMat); continue; }
    var signMat = new THREE.MeshBasicMaterial({
      map: signTex,
      side: THREE.DoubleSide
    });
    var signAspect = signTex.image.width / signTex.image.height;
    var sign = wideShadow(new THREE.Mesh(new THREE.PlaneGeometry(2.75 * signAspect, 2.75), signMat), true, false);

    sign.position.set(sp.x + sl.x * sideS * (WALL_HALF + 3.6), groundY(track, si, sideS * (WALL_HALF + 3.6)) + 2.9, sp.z + sl.z * sideS * (WALL_HALF + 3.6));
    /* +PI so the lettered FRONT face turns back up the road to meet the
       driver. Facing it down-track shows the mirrored reverse. */
    sign.rotation.y = datan2(sf.x, sf.z) + Math.PI;
    scene.add(sign);

    for (var leg = -1; leg <= 1; leg += 2) {
      var legMesh = wideShadow(new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.0, 0.35), standMat), true, false);
      legMesh.position.set(
        sp.x + sl.x * sideS * (WALL_HALF + 3.6) + sf.x * leg * 4.6,
        groundY(track, si, sideS * (WALL_HALF + 3.6)) + 1.5,
        sp.z + sl.z * sideS * (WALL_HALF + 3.6) + sf.z * leg * 4.6
      );
      scene.add(legMesh);
    }
  }

  /* crossed-quad treeline (a city circuit has its own trees, or none) */
  if (!track.def.city) {
    /* Monaco's trees are palms */
    var treeTex = texFromCanvas(track.id === 'monaco-gp-v2' ? makePalmTex() : makeTreeTex(), 1, 1, true);
    var treeMat = new THREE.MeshStandardMaterial({
      map: treeTex, transparent: false, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1.0, metalness: 0.0
    });
    var treeBuf = new RibbonBuilder();
    var treeProbe = { i: 0, lateral: 0, s: 0, y: 0, fwd: null, lat: null };
    var placed = 0, treeFeet = 0;
    for (i = 0; i < n; i += 2) {
      for (var side2 = -1; side2 <= 1; side2 += 2) {
        if (rnd() > 0.55) continue;
        if (track.def.standRing && side2 > 0) continue;
        var d = WALL_HALF + (track.def.standRing ? 56 : 20) + rnd() * 90;
        var tp = track.p[i], tl = track.lat[i];
        var x = tp.x + tl.x * side2 * d + (rnd() - 0.5) * 14;
        var z = tp.z + tl.z * side2 * d + (rnd() - 0.5) * 14;
        if (track.id === 'monaco-gp-v2' && (monacoInWater(x, z) || monacoShoreDist(x, z) < 8)) continue; /* harbour */

        track.frame(x, z, null, treeProbe);
        if (Math.abs(treeProbe.lateral) < WALL_HALF + 6) continue;
        /* not past the pavement's edge where it stops short (trackSkirt) */
        if (track.def.skirtClip &&
            Math.abs(treeProbe.lateral) > WALL_HALF + trackSkirt(track)[treeProbe.lateral > 0 ? 1 : 0][treeProbe.i] - 2) continue;

        var vergeEdge = WALL_HALF + VERGE;
        var y = groundY(track, treeProbe.i, clamp(treeProbe.lateral, -vergeEdge, vergeEdge)) - 0.6;
        var hgt = 9 + rnd() * 9;
        var wdt = hgt * 0.62;
        pushCrossQuad(treeBuf, x, y, z, wdt, hgt, rnd() * TAU);
        placed++;
        treeFeet += y;
        if (placed > 420) break;
      }
      if (placed > 420) break;
    }
    var trees = new THREE.Mesh(treeBuf.geometry(), treeMat); trees.castShadow = true; trees.receiveShadow = true;
    scene.add(trees);
  }

  /* Monaco GP Real 3D Tunnel Canopy, Fairmont Hotel & Urban Street Environment */
  var town = null;
  if (track.id === 'monaco-gp-v2') {
    town = buildMonacoTunnelAndUrbanScenery(track, scene);
  } else if (track.id === 'las-vegas-v1') {
    town = buildLasVegasScenery(track, scene);
  }

  /* drifting cloud plane */
  var cloudTex = texFromCanvas(makeCloudTex(), 1, 1, true);
  var cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, opacity: 0.85, depthWrite: false, fog: false });
  var clouds = new THREE.Group();
  for (i = 0; i < 14; i++) {
    var cq = new THREE.Mesh(new THREE.PlaneGeometry(420, 190), cloudMat);
    var ang = rnd() * TAU, rad = 700 + rnd() * 1300;
    cq.position.set(dcos(ang) * rad, 250 + rnd() * 150, dsin(ang) * rad);
    cq.rotation.y = -ang + Math.PI / 2;
    clouds.add(cq);
  }
    scene.add(clouds);

  /* Massive City Ground Plane to block the sky "flooding" effect on the right */
  var cityGroundGeo = new THREE.PlaneGeometry(4000, 4000);
  var cityGroundMat = new THREE.MeshStandardMaterial({ color: srgb(0x555555), roughness: 0.9, metalness: 0.1 });
  var cityGround = new THREE.Mesh(cityGroundGeo, cityGroundMat);
  cityGround.rotation.x = -Math.PI / 2;
  cityGround.position.set(0, -10.0, 0); // Just below sea and track
  cityGround.receiveShadow = true;
  scene.add(cityGround);
  /* a town may lay its own streets on it (Las Vegas) */
  if (town && town.dressGround) town.dressGround(cityGround);


  /* `ground`, `groundTop` and `treeFeet` are for the shadows across the
     whole view (see the note on the ground in applyShadowMode, 40-game.js):
     the plane above; how high it could lie and still be under every part of
     the verge, which is 10 cm below the lowest point of the verge's outer
     edge; and the mean height the trees stand at. Monaco gives no
     groundTop: its plane has to stay below the sea. */
  var groundTop = null;
  if (track.id !== 'monaco-gp-v2') {
    groundTop = Infinity;
    for (i = 0; i < n; i++) {
      groundTop = Math.min(groundTop,
        groundY(track, i, WALL_HALF + VERGE), groundY(track, i, -(WALL_HALF + VERGE)));
    }
    groundTop -= 0.55 + 0.1;
  }
  /* `setHour`, `farGroundShadow` and `sparseShadows` are Monaco's, for the
     tier with the physical sky and the shadows across the whole view. See
     the notes where buildMonacoTunnelAndUrbanScenery makes them. */
  return {
    clouds: clouds, ground: cityGround, groundTop: groundTop, treeFeet: placed ? treeFeet / placed : 0,
    setHour: town ? town.setHour : null,
    /* the track samples under Monaco's tunnel roof, where no rain falls */
    tunnel: town && town.tunnel ? town.tunnel : null,
    farGroundShadow: !town || !!town.flatGround,
    sparseShadows: !!town
  };
}

/* MONACO UNDER THE PHYSICAL SKY. What the town's own materials are set to
   while the sky is the physical one, at any hour; under the dome every one
   of them is as it was built, to the last figure.

   sea        Under the dome the sea is a smooth teal mirror of a painted
              sky that is the same blue all round. The physical sky is many
              times brighter at the horizon towards a low sun, and a smooth
              surface seen from a few metres up reflects the horizon, so the
              water came out as a sheet of near white, and the sun's own
              highlight on it as a small hard patch far past white. So here
              it is deep water: a dark blue of its own, a fifth of the sky's
              reflection (which leaves it violet away from the sun and warm
              towards it), and rough, so that the sun's highlight is a wide
              soft sheen towards the sun and not a patch. Smoother than this
              (0.36 and 0.5 were tried) the highlight is far past white over
              half the harbour and the bloom makes a lamp of it.
   tunnel     what the tunnel's own concrete is drawn at, as a multiple of
              its painted colour, red, green and blue, with no light on it
              at all. The sky's light, the fill and the light of the
              environment are shadowed by nothing: by them the wall that
              faces the sunset was lit like a house front and the one
              opposite was black, 5 m under a roof. So under the physical
              sky the tunnel is not lit, it is given the look of concrete by
              lamplight: dark, warm, and enough to see the walls go by.
   shade      what the road and the barriers inside the tunnel are
              multiplied by: between two lamps, and under one (see the
              tunnel's shade in buildMonacoTunnelAndUrbanScenery). The sky's
              light and the fill are shadowed by nothing, so they lit the
              road in the tunnel like open air. The cars are left alone:
              they read as lit by the lamps.
   lamps      how bright the ceiling strips are drawn, as a multiple of
              their gold. It passes the bloom's threshold, so they glow as
              lamps do.
   windows    the colour of a lit window at its brightest, in linear light,
              before the hour's own strength (the `windows` of a row in
              TIME_OF_DAY_AT, 32-sky.js; an hour without one has none lit). */
var MONACO_PHYSICAL = {
  sea: { color: 0x10304f, roughness: 0.80, metalness: 0.20, envMapIntensity: 0.22 },
  tunnel: [2.4, 1.9, 1.4],
  shade: { dark: [0.42, 0.37, 0.34], lit: [0.92, 0.72, 0.46] },
  lamps: 5.0,
  windows: [1.00, 0.72, 0.42]
};

/* A blend that multiplies what is already drawn by the colour of what is
   drawn over it, in the engine's own numbers: CustomBlending, AddEquation,
   ZeroFactor and SrcColorFactor in the constants.js of three.js. They are
   written out because the vendored bundle carries none of the four names
   (tools/three-entry.webgpu.js), and a new name means building the bundle
   again, which is a step with checks of its own. The numbers are the same in
   r128 and in 0.187. An engine update has to look at them. */
var BLEND_MULTIPLY = { blending: 5, blendEquation: 100, blendSrc: 200, blendDst: 202 };

/* Monaco's water: Port Hercule and the sea beyond it, as one outline in world
   metres (x, z). It follows the real shore: the harbour lies against the
   Swimming Pool, the quay from the Nouvelle Chicane to Tabac, and La
   Rascasse, and the open sea runs along the outside of the tunnel. The shore
   points were laid from the track, 22 m out on the water side every fifth
   sample from the tunnel to La Rascasse (none inside the Swimming Pool's S,
   where that line crosses itself), and checked so that no part of the road
   is nearer the water than 15 m. They belong to this layout: if the circuit moves, lay them
   again. The last four points are far out to sea and close the outline. */
var MONACO_WATER = [
  [719.8, -675], [736.6, -643.2], [734.2, -619.5], [731.6, -601.2], [730.5, -584.9],
  [729.7, -565.9], [727.7, -546.3], [724.8, -526.8], [720.7, -507.3], [715.5, -488.2],
  [709.2, -469.4], [701.8, -451.1], [693.3, -433.2], [683.9, -415.8], [673.5, -399],
  [662, -382.8], [649.7, -367.3], [636.6, -352.6], [622.6, -338.6], [607.8, -325.4],
  [592.2, -313.1], [575.8, -301.7], [559.1, -291.5], [542.4, -282.2], [525.4, -273.3],
  [508.8, -265.1], [492, -256.7], [473.6, -248.4], [454.7, -241.6], [435.9, -236.1],
  [416.6, -231.5], [398.4, -228.1], [380.3, -224.7], [360.4, -221.2], [348.7, -219],
  [346.2, -216.4], [314.3, -193.3], [290.9, -196], [280.5, -196.7], [264.6, -194.8],
  [241.9, -191.6], [223.7, -189.2], [205.6, -186.7], [187.3, -184.2], [169.1, -181.6],
  [151, -178.9], [132.5, -176], [112.6, -173.2], [95.8, -171.1], [89, -170.8],
  [84, -164.4], [77.1, -150.1], [70, -132.5], [65.5, -116.4], [62.6, -100.1],
  [61.4, -83.3], [61.8, -67.8], [64, -57], [68.7, -50.6], [87, -33.6],
  [96.7, -8.1], [100.1, 11.8], [103.1, 29.6], [106.4, 47.8], [107.5, 53.4],
  [119.6, 64.4], [136.9, 88.5], [134.3, 124.9], [110.7, 166.5], [120.7, 186.7],
  [128.1, 197.2], [137.8, 208.4], [148.9, 217.1], [163.1, 223.7], [187.2, 238.1],
  [195.5, 279.1], [166.3, 302.2], [330, 330], [1300, 330], [1300, -760],
  [760, -760]
];

/* Whether (x, z) is in Monaco's water, and how far it is from the shore. */
function monacoInWater(x, z) {
  var P = MONACO_WATER, inside = false;
  for (var a = 0, b = P.length - 1; a < P.length; b = a++) {
    var xa = P[a][0], za = P[a][1], xb = P[b][0], zb = P[b][1];
    if ((za > z) !== (zb > z) && x < (xb - xa) * (z - za) / (zb - za) + xa) inside = !inside;
  }
  return inside;
}
function monacoShoreDist(x, z) {
  var P = MONACO_WATER, best = Infinity;
  for (var a = 0, b = P.length - 1; a < P.length; b = a++) {
    var x1 = P[b][0], z1 = P[b][1], dx = P[a][0] - x1, dz = P[a][1] - z1;
    var u = clamp(((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz), 0, 1);
    var ex = x - x1 - u * dx, ez = z - z1 - u * dz;
    best = Math.min(best, Math.sqrt(ex * ex + ez * ez));
  }
  return best;
}

/* Triangles for a simple polygon in the ground plane, by clipping ears, each
   wound to face up. The engine bundle carries no ShapeGeometry, and the
   water's outline is not star shaped, so a fan from one point will not do. */
function groundPolygonTriangles(P) {
  var idx = [], i, out = [];
  for (i = 0; i < P.length; i++) idx.push(i);
  function cross(a, b, c) { return (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]) - (P[b][0] - P[a][0]) * (P[c][1] - P[a][1]); }
  var area = 0;
  for (i = 0; i < P.length; i++) area += cross(0, i, (i + 1) % P.length);
  var turn = area > 0 ? 1 : -1;
  function inTri(p, a, b, c) {
    return cross(a, b, p) * turn >= 0 && cross(b, c, p) * turn >= 0 && cross(c, a, p) * turn >= 0;
  }
  var guard = 0;
  while (idx.length > 3 && guard++ < 10000) {
    for (i = 0; i < idx.length; i++) {
      var a = idx[(i + idx.length - 1) % idx.length], b = idx[i], c = idx[(i + 1) % idx.length];
      if (cross(a, b, c) * turn <= 0) continue;
      var ear = true;
      for (var j = 0; j < idx.length && ear; j++) {
        var q = idx[j];
        if (q !== a && q !== b && q !== c && inTri(q, a, b, c)) ear = false;
      }
      if (!ear) continue;
      out.push(turn > 0 ? [a, b, c] : [a, c, b]);
      idx.splice(i, 1);
      break;
    }
  }
  out.push(turn > 0 ? [idx[0], idx[1], idx[2]] : [idx[0], idx[2], idx[1]]);
  return out;
}


function buildMonacoTunnelAndUrbanScenery(track, scene) {
  var n = track.n;
  var rnd = mulberry32(12345);
  var tunnelBuilder = new RibbonBuilder();
  var lightBuilder = new RibbonBuilder();
  var darkConcrete = srgb(0x22242a);
  var lightConcrete = srgb(0x555860);
  var goldLight = new THREE.Color(0xffd700);

  /* from the circuit's own definition (metres along the lap, from the map's
     tunnel tag), so the roof stays over the road the map says is covered */
  var tunnelStart = Math.round(track.def.tunnel[0] / track.ds);
  var tunnelEnd = Math.round(track.def.tunnel[1] / track.ds);

  /* 3D Tunnel Canopy & Inside Ceiling Lights */
  for (var i = tunnelStart; i < tunnelEnd; i++) {
    var i2 = (i + 1) % n;
    var H = 5.8;
    var wL = -WALL_HALF;
    var wR = WALL_HALF;

    var bL0 = edgeY(track, i, wL, 1.25), bL1 = edgeY(track, i2, wL, 1.25);
    var bR0 = edgeY(track, i, wR, 1.25), bR1 = edgeY(track, i2, wR, 1.25);

    var rL0 = edgeY(track, i, wL, H), rL1 = edgeY(track, i2, wL, H);
    var rR0 = edgeY(track, i, wR, H), rR1 = edgeY(track, i2, wR, H);

    /* Tunnel Roof Ceiling (inner face looking down) */
    tunnelBuilder.quad(rL0, rL1, rR1, rR0, [[0, 0], [0, 1], [1, 1], [1, 0]], darkConcrete);

    /* Tunnel Upper Side Walls */
    tunnelBuilder.quad(bL0, bL1, rL1, rL0, [[0, 0], [0, 1], [1, 1], [1, 0]], darkConcrete);
    tunnelBuilder.quad(rR0, rR1, bR1, bR0, [[0, 0], [0, 1], [1, 1], [1, 0]], darkConcrete);

    /* Outer Roof Cover */
    var oL0 = edgeY(track, i, wL - 1.0, H + 0.4), oL1 = edgeY(track, i2, wL - 1.0, H + 0.4);
    var oR0 = edgeY(track, i, wR + 1.0, H + 0.4), oR1 = edgeY(track, i2, wR + 1.0, H + 0.4);
    tunnelBuilder.quad(oL0, oL1, oR1, oR0, [[0, 0], [0, 1], [1, 1], [1, 0]], lightConcrete);

    /* Interior Ceiling Lights */
    if (i % 3 === 0) {
      var lA0 = edgeY(track, i, -2.5, H - 0.05), lA1 = edgeY(track, i2, -2.5, H - 0.05);
      var lB0 = edgeY(track, i, -1.5, H - 0.05), lB1 = edgeY(track, i2, -1.5, H - 0.05);
      lightBuilder.quad(lA0, lA1, lB1, lB0, [[0,0],[0,1],[1,1],[1,0]], goldLight);

      var rA0 = edgeY(track, i, 1.5, H - 0.05), rA1 = edgeY(track, i2, 1.5, H - 0.05);
      var rB0 = edgeY(track, i, 2.5, H - 0.05), rB1 = edgeY(track, i2, 2.5, H - 0.05);
      lightBuilder.quad(rA0, rA1, rB1, rB0, [[0,0],[0,1],[1,1],[1,0]], goldLight);
    }
  }

  var tunnelMesh = new THREE.Mesh(tunnelBuilder.geometry(), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.8, metalness: 0.2, side: THREE.DoubleSide
  }));
  tunnelMesh.castShadow = true; tunnelMesh.receiveShadow = true; scene.add(tunnelMesh);
  /* the tunnel's two materials: as built, and by lamplight (see `tunnel` in
     MONACO_PHYSICAL). setHour puts one or the other on the mesh. */
  var tunnelBuilt = tunnelMesh.material;
  var tunnelLamplit = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  tunnelLamplit.color.setRGB(MONACO_PHYSICAL.tunnel[0], MONACO_PHYSICAL.tunnel[1], MONACO_PHYSICAL.tunnel[2]);

  var lightMesh = new THREE.Mesh(lightBuilder.geometry(), new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide
  }));
  scene.add(lightMesh);

  /* THE TUNNEL'S SHADE, for the tier with the physical sky. Only the sun
     casts a shadow. The light of the sky and the fill reach every surface
     whatever is over it, and at dusk they are most of the light there is, so
     the road in the tunnel was as bright as the street outside. A light for
     each lamp, or a shadowed sky, would cost every frame of the lap for the
     sake of 390 m of it.

     So the shade is laid on: a skin 6 cm over the road and the runoff and
     4 cm inside each barrier, drawn after everything solid, that multiplies
     what is behind it by its own colour (white leaves it alone). It is white
     at each mouth and comes down over the first ten samples in, about 37 m,
     as daylight does in a real tunnel. Inside, it is lighter and warm at
     each sample that carries a lamp and dark and cool between them, so the
     lamps lay pools of light on the road that go by under the car. A car is
     in front of the skin and keeps its light. Hidden until setHour shows
     it. */
  var shadeBuilder = new RibbonBuilder();
  var shadeUv = [[0, 0], [0, 1], [1, 1], [1, 0]];
  function shadeAt(si) {
    var c = si % 3 === 0 ? MONACO_PHYSICAL.shade.lit : MONACO_PHYSICAL.shade.dark;
    var open = 1 - smoothstep(0, 10, Math.min(si - tunnelStart, tunnelEnd - si));
    return new THREE.Color(c[0] + (1 - c[0]) * open, c[1] + (1 - c[1]) * open, c[2] + (1 - c[2]) * open);
  }
  /* the road is crowned over the runoff (runoffDrop), so the floor is laid
     in the three flat parts it has */
  var shadeAcross = [-WALL_HALF + 0.04, -HALF_W, HALF_W, WALL_HALF - 0.04];
  for (i = tunnelStart; i < tunnelEnd; i++) {
    var j2 = (i + 1) % n, k0 = shadeAt(i), k1 = shadeAt(i + 1);
    for (var sa = 0; sa < 3; sa++) {
      shadeBuilder.quad(edgeY(track, i, shadeAcross[sa], 0.06), edgeY(track, j2, shadeAcross[sa], 0.06),
        edgeY(track, j2, shadeAcross[sa + 1], 0.06), edgeY(track, i, shadeAcross[sa + 1], 0.06), shadeUv, k0, k1);
    }
    var inL = shadeAcross[0], inR = shadeAcross[3];
    shadeBuilder.quad(edgeY(track, i, inL, 1.25), edgeY(track, j2, inL, 1.25),
      edgeY(track, j2, inL, 0.06), edgeY(track, i, inL, 0.06), shadeUv, k0, k1);
    shadeBuilder.quad(edgeY(track, i, inR, 0.06), edgeY(track, j2, inR, 0.06),
      edgeY(track, j2, inR, 1.25), edgeY(track, i, inR, 1.25), shadeUv, k0, k1);
  }
  var shadeMesh = new THREE.Mesh(shadeBuilder.geometry(), new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, fog: false, transparent: true, depthWrite: false,
    blending: BLEND_MULTIPLY.blending, blendEquation: BLEND_MULTIPLY.blendEquation,
    blendSrc: BLEND_MULTIPLY.blendSrc, blendDst: BLEND_MULTIPLY.blendDst
  }));
  shadeMesh.visible = false;
  shadeMesh.renderOrder = 1;
  scene.add(shadeMesh);

  /* THE LAMPS THAT CAN BE SEEN. The ceiling strips above (lightMesh) are set
     5 cm under the height the roof has over the middle of the road, but the
     roof is hung from the tops of the two walls, which stand on the runoff,
     22 cm lower (runoffDrop). So the strips are above the ceiling and no
     camera has ever seen them. They are left as they are, because the dome's
     picture must not move; under the physical sky the tunnel gets strips of
     its own, 8 cm under the roof where it really is. */
  var lampBuilder = new RibbonBuilder();
  function underRoof(si, off) {
    var p = track.p[si], l = track.lat[si];
    var yL = groundY(track, si, -WALL_HALF), yR = groundY(track, si, WALL_HALF);
    return vec(p.x + l.x * off, yL + (yR - yL) * (off + WALL_HALF) / (2 * WALL_HALF) + 5.8 - 0.08, p.z + l.z * off);
  }
  for (i = tunnelStart; i < tunnelEnd; i += 3) {
    var l2 = (i + 1) % n;
    for (var ls = -1; ls <= 1; ls += 2) {
      lampBuilder.quad(underRoof(i, ls * 1.5), underRoof(l2, ls * 1.5), underRoof(l2, ls * 2.5), underRoof(i, ls * 2.5),
        shadeUv, goldLight);
    }
  }
  var lampMesh = new THREE.Mesh(lampBuilder.geometry(), new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, fog: false
  }));
  lampMesh.material.color.setScalar(MONACO_PHYSICAL.lamps);
  lampMesh.visible = false;
  scene.add(lampMesh);

  /* Tunnel Entrance & Exit Portals */
  function buildPortal(idx, title) {
    var p = track.p[idx], f = track.fwd[idx];
    var yaw = datan2(f.x, f.z);
    var g = new THREE.Group();
    var archMat = new THREE.MeshStandardMaterial({ color: srgb(0x3a3d45), roughness: 0.7 });
    
    var archW = WALL_HALF * 2 + 3;
    var arch = new THREE.Mesh(new THREE.BoxGeometry(archW, 2.2, 2.5), archMat);
    arch.position.set(p.x, p.y + 6.2, p.z);
    arch.rotation.y = yaw;
    g.add(arch);

    var bannerTex = texFromCanvas(makeCheckeredBannerTex(title, '#ff8000', '#1b1c22', '#ffffff'), 1, 1, true);
    var sign = new THREE.Mesh(new THREE.PlaneGeometry((WALL_HALF + 1.5) * 2, 2.6),
      new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide, fog: false }));
    
    // Position it slightly in front of the arch (from the driver's perspective)
    // Driver comes from -f. So to face the driver, we move it back along -f.
    var signOffset = idx === tunnelStart ? -1.3 : -1.3; 
    sign.position.set(p.x + f.x * signOffset, p.y + 6.2, p.z + f.z * signOffset);
    sign.rotation.y = yaw + Math.PI;
    g.add(sign);
    scene.add(g);
  }

  buildPortal(tunnelStart, 'THE TUNNEL - MONTE CARLO');
  buildPortal(tunnelEnd, 'TUNNEL EXIT - NOUVELLE CHICANE');

  /* Fairmont Hotel on top of Tunnel */
  var midI = Math.floor((tunnelStart + tunnelEnd) / 2);
  var midP = track.p[midI], midL = track.lat[midI], midF = track.fwd[midI];
  var midYaw = datan2(midF.x, midF.z);

  var hotelMat = new THREE.MeshStandardMaterial({ color: srgb(0xdedad4), roughness: 0.8 });
  var hotel = new THREE.Mesh(new THREE.BoxGeometry(40, 16, 50), hotelMat);
  hotel.position.set(midP.x + midL.x * 18, midP.y + 14, midP.z + midL.z * 18);   /* its sea face on the shore */
  hotel.rotation.y = midYaw;
  hotel.castShadow = true; hotel.receiveShadow = true; scene.add(hotel);

  /* the casino is one of the landmarks (buildMonacoLandmarks) */

  /* Harbour, Mediterranean Sea and superyachts. The water is MONACO_WATER. */
  var seaGeo = new THREE.BufferGeometry();
  var seaVerts = [];
  var seaTris = groundPolygonTriangles(MONACO_WATER);
  for (var ci = 0; ci < seaTris.length; ci++) {
    for (var cv = 0; cv < 3; cv++) {
      var wp = MONACO_WATER[seaTris[ci][cv]];
      seaVerts.push(wp[0], 0, wp[1]);
    }
  }
  seaGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(seaVerts), 3));
  seaGeo.computeVertexNormals();

  /* envMapIntensity 1.15 is there for the engine move and nothing else. The
     sea is smooth and metallic, so most of what it shows is the sky it
     reflects, and three.js 0.187 shades that reflection duller than r128 did:
     the light part of the water read 77,152,183 where r128 gave 94,161,190.
     At 1.15 it reads 87,158,189, and every Monaco still that shows the sea
     moved toward the r128 picture. At 1.3 the darker water overshot. Game's
     ownEnvironment is what makes the number apply (it does nothing on a
     material that takes its light from scene.environment).

     RULED in fix round 1 of the move's stage A: the 1.15 is accepted, as a
     compensation toward the live picture. It is a number of the port, not of
     the game's look, and it goes if the engine ever shades the reflection as
     r128 did.

     It was taken out once, in fix round 2, and put back. Its test is that it
     harms no still by more than 0.2, and that was first read for each
     channel of each still, where blue in the high view rises by 0.309. The
     ruling that followed reads it by the still, on the figure the picture
     gate reads (a still's highest channel): by that reading no still rises,
     and the worst still of the set falls from 4.556 to 3.255. */
  var seaMat = new THREE.MeshStandardMaterial({ color: srgb(0x005f73), roughness: 0.25, metalness: 0.6, envMapIntensity: 1.15 });
  var sea = new THREE.Mesh(seaGeo, seaMat);
  /* the water lies just under the lowest road, which is the harbour front */
  var harbourY = Infinity;
  for (var hi = 0; hi < n; hi++) harbourY = Math.min(harbourY, track.p[hi].y);
  sea.position.set(0, harbourY - 0.4, 0);
  sea.receiveShadow = true; scene.add(sea);
  track.sea = sea;
  /* the sea as it is built, which is the sea under the dome */
  var seaBuilt = { color: seaMat.color.clone(), roughness: seaMat.roughness, metalness: seaMat.metalness, envMapIntensity: seaMat.envMapIntensity };
  var seaDeep = MONACO_PHYSICAL.sea;

  var yachtHullMat = new THREE.MeshStandardMaterial({ color: srgb(0xf0f2f5), roughness: 0.3, metalness: 0.2 });
  var yachtDeckMat = new THREE.MeshStandardMaterial({ color: srgb(0x20242a), roughness: 0.5 });

  
  
    var yachtPositions = [];
  var placedBoats = 0;
  var attempts = 0;
  while (placedBoats < 120 && attempts < 3000) {
    attempts++;
    /* the first half in Port Hercule, which is packed, the rest anywhere on
       the water near the circuit; all clear of the shore */
    var inPort = placedBoats < 60;
    var bx = inPort ? 60 + rnd() * 320 : 60 + rnd() * 760;
    var bz = inPort ? -215 + rnd() * 545 : -660 + rnd() * 990;
    if (!monacoInWater(bx, bz) || monacoShoreDist(bx, bz) < 25) continue;

    yachtPositions.push({
      x: bx,
      z: bz,
      yaw: rnd() * Math.PI * 2,
      type: rnd() > 0.35 ? 1 : (rnd() > 0.5 ? 0 : 2) // 65% sailboats, 17.5% superyachts, 17.5% small boats
    });
    placedBoats++;
  }

  var safeDistSqYacht = (WALL_HALF + 15) * (WALL_HALF + 15);

  yachtPositions.forEach(function (pos) {
    var hitsTrack = false;
    for (var tj = 0; tj < n; tj += 3) {
      var tp = track.p[tj];
      var dx = pos.x - tp.x, dz = pos.z - tp.z;
      if (dx * dx + dz * dz < safeDistSqYacht) {
        hitsTrack = true;
        break;
      }
    }
    if (hitsTrack) return;

    var yacht = new THREE.Group();
    
    if (pos.type === 0 || pos.type === 2) {
      var scale = pos.type === 0 ? 1.2 : 0.6;
      var hw = 4 * scale;
      var hl = 12 * scale;
      var hh = 2.5 * scale;

      var backHull = new THREE.Mesh(new THREE.BoxGeometry(hw*2, hh*2, hl*2), yachtHullMat);
      backHull.position.set(0, hh, -hl/2);
      yacht.add(backHull);

      var bowWedge = new THREE.BufferGeometry();
      var verts = new Float32Array([
        -hw, 0, 0,    hw, 0, 0,     0, 0, hl*1.5,
        -hw, hh*2, 0, hw, hh*2, 0,  0, hh*2, hl*1.5,
        -hw, 0, 0,   -hw, hh*2, 0,  0, hh*2, hl*1.5,
        -hw, 0, 0,    0, hh*2, hl*1.5, 0, 0, hl*1.5,
         hw, 0, 0,    hw, hh*2, 0,  0, hh*2, hl*1.5,
         hw, 0, 0,    0, hh*2, hl*1.5, 0, 0, hl*1.5,
        -hw, 0, 0,    hw, 0, 0,     hw, hh*2, 0,
        -hw, 0, 0,    hw, hh*2, 0, -hw, hh*2, 0
      ]);
      bowWedge.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      bowWedge.computeVertexNormals();
      var bow = new THREE.Mesh(bowWedge, yachtHullMat);
      bow.position.set(0, 0, hl/2);
      yacht.add(bow);

      var cabin = new THREE.Mesh(new THREE.BoxGeometry(hw*1.5, 2.5*scale, hl*1.2), yachtDeckMat);
      cabin.position.set(0, hh*2 + 1.25*scale, -hl/4);
      yacht.add(cabin);
        
      var winGeo = new THREE.BoxGeometry(hw*1.55, 1.2*scale, hl*1.25);
      var windowMat = new THREE.MeshBasicMaterial({color: 0x050505});
      var windows = new THREE.Mesh(winGeo, windowMat);
      windows.position.set(0, hh*2 + 1.25*scale, -hl/4);
      yacht.add(windows);

      var roof = new THREE.Mesh(new THREE.BoxGeometry(hw*1.4, 0.5*scale, hl*1.1), yachtHullMat);
      roof.position.set(0, hh*2 + 2.5*scale + 0.25*scale, -hl/4);
      yacht.add(roof);
        
      if (pos.type === 0) {
        var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 8, 8), yachtHullMat);
        mast.position.set(0, hh*2 + 4 + 2.5, -hl/4);
        yacht.add(mast);
      }
    } else {
      // Sailboat
      var scale = 0.8 + rnd() * 0.6;
      var hw = 3 * scale;
      var hl = 10 * scale;
      var hh = 2 * scale;

      var backHull = new THREE.Mesh(new THREE.BoxGeometry(hw*2, hh*2, hl*2), yachtHullMat);
      backHull.position.set(0, hh, -hl/2);
      yacht.add(backHull);

      var bowWedge = new THREE.BufferGeometry();
      var verts = new Float32Array([
        -hw, 0, 0,    hw, 0, 0,     0, 0, hl*1.5,
        -hw, hh*2, 0, hw, hh*2, 0,  0, hh*2, hl*1.5,
        -hw, 0, 0,   -hw, hh*2, 0,  0, hh*2, hl*1.5,
        -hw, 0, 0,    0, hh*2, hl*1.5, 0, 0, hl*1.5,
         hw, 0, 0,    hw, hh*2, 0,  0, hh*2, hl*1.5,
         hw, 0, 0,    0, hh*2, hl*1.5, 0, 0, hl*1.5,
        -hw, 0, 0,    hw, 0, 0,     hw, hh*2, 0,
        -hw, 0, 0,    hw, hh*2, 0, -hw, hh*2, 0
      ]);
      bowWedge.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      bowWedge.computeVertexNormals();
      var bow = new THREE.Mesh(bowWedge, yachtHullMat);
      bow.position.set(0, 0, hl/2);
      yacht.add(bow);

      // Cabin (small)
      var cabin = new THREE.Mesh(new THREE.BoxGeometry(hw*1.2, 1.5*scale, hl*0.8), yachtDeckMat);
      cabin.position.set(0, hh*2 + 0.75*scale, -hl/4);
      yacht.add(cabin);

      // Tall mast
      var mastHeight = (28 + rnd() * 12) * scale;
      var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, mastHeight, 8), yachtHullMat);
      mast.position.set(0, hh*2 + mastHeight/2, 0);
      yacht.add(mast);
    }

    /* How far from the camera each part is worth a shadow (shadowReach, read
       by ShadowRig.sortCasters): the hull and the bow of a boat through the
       third cascade, a superyacht's hull through the last, and the cabin,
       the windows, the roof and the mast through the second only. A mast is
       30 cm across and a texel of the third cascade is half a metre. */
    yacht.traverse(function(c) {
      if (c.isMesh) {
        c.castShadow = true; c.receiveShadow = true;
        c.userData.shadowReach = c === backHull ? (pos.type === 0 ? 4 : 3) : (c === bow ? 3 : 2);
      }
    });

    yacht.position.set(pos.x, harbourY + 0.1, pos.z);
    yacht.rotation.y = pos.yaw;
    scene.add(yacht);
  });

  /* fences, street fronts, the hill, palms and stands: see buildMonacoStreetscape */
  var plan = monacoLandmarkPlan(track);
  var street = buildMonacoStreetscape(track, scene, tunnelStart, tunnelEnd, plan);
  buildMonacoLandmarks(track, scene, plan);

  /* Monte Carlo Urban Buildings along streets */
  var buildingTex1 = texFromCanvas(makeBuildingTex('#dbd3c5', '#1a1f24'), 1, 1, true);
  var buildingTex2 = texFromCanvas(makeBuildingTex('#c9bba8', '#2a2f34'), 1, 1, true);
  var buildingTex3 = texFromCanvas(makeBuildingTex('#b0a18f', '#1a1f24'), 1, 1, true);
  var buildingMat1 = new THREE.MeshStandardMaterial({ map: buildingTex1, roughness: 0.8 });
  var buildingMat2 = new THREE.MeshStandardMaterial({ map: buildingTex2, roughness: 0.8 });
  var buildingMat3 = new THREE.MeshStandardMaterial({ map: buildingTex3, roughness: 0.8 });
  var mats = [buildingMat1, buildingMat2, buildingMat3];
  /* the lit windows, for an hour that has them: see makeWindowLightTex */
  var windowLight = new THREE.CanvasTexture(makeWindowLightTex());
  windowLight.wrapS = windowLight.wrapT = THREE.RepeatWrapping;
  windowLight.repeat.set(0.25, 0.25);

  var step = 6;
  for (var bi = 0; bi < n; bi += step) {
    if (bi >= tunnelStart - 25 && bi <= tunnelEnd + 25) continue;

    var bp = track.p[bi], bl = track.lat[bi], bf = track.fwd[bi];
    var bYaw = datan2(bf.x, bf.z);
    var cosY = dcos(bYaw), sinY = dsin(bYaw);

    for (var bSide = -1; bSide <= 1; bSide += 2) {
      var bDist = track.id === 'monaco-gp-v2' ? WALL_HALF + 15 + (bi % 4) * 5 : WALL_HALF + 30 + (bi % 3) * 6;
      var bx = bp.x + bl.x * bSide * bDist;
      var bz = bp.z + bl.z * bSide * bDist;

      var bHeight = 16 + (bi % 5) * 8;
      var bWidth = 16 + (bi % 2) * 6;
      var bDepth = 14;
      /* no building in the harbour or the sea, nor standing on the quay's edge */
      if (monacoInWater(bx, bz) || monacoShoreDist(bx, bz) < bWidth / 2 + 6) continue;
      if (plan.blocks(bx, bz, bWidth / 2 + 2)) continue;   /* a landmark stands there */

      /* Dense rotated 2D footprint grid check against ALL track sample points across the ENTIRE circuit */
      var marginW = bWidth / 2 + 5;
      var marginD = bDepth / 2 + 5;
      var safeDistSq = (WALL_HALF + 4) * (WALL_HALF + 4); /* 4m clearance from track centerline */
      var hitsTrack = false;

      for (var u = -1.0; u <= 1.0; u += 0.5) {
        for (var v = -1.0; v <= 1.0; v += 0.5) {
          var lx = u * marginW;
          var lz = v * marginD;
          /* Rotate local footprint offsets by bYaw into world space */
          var wx = bx + lx * cosY - lz * sinY;
          var wz = bz + lx * sinY + lz * cosY;

          for (var tj = 0; tj < n; tj += 2) {
            var tp = track.p[tj];
            var dx = wx - tp.x, dz = wz - tp.z;
            if (dx * dx + dz * dz < safeDistSq) {
              hitsTrack = true;
              break;
            }
          }
          if (hitsTrack) break;
        }
        if (hitsTrack) break;
      }
      if (hitsTrack) continue;

      /* Where the pavement stops short (trackSkirt), a building past its edge
         rises from the town ground below the retaining wall instead of
         hanging in the air at the road's height. Its roof stays where it was. */
      var bBase = bp.y - 0.5;
      if (track.def.skirtClip &&
          bDist + Math.max(bWidth, bDepth) / 2 > WALL_HALF + trackSkirt(track)[bSide > 0 ? 1 : 0][bi]) bBase = -10;
      var bTall = bp.y - 0.5 + bHeight - bBase;
      var bGeo = new THREE.BoxGeometry(bWidth, bTall, bDepth);
      var pos = bGeo.attributes.position;
      var uv = bGeo.attributes.uv;
      for (var i = 0; i < uv.count; i++) {
        var x = pos.getX(i);
        var y = pos.getY(i);
        var z = pos.getZ(i);
        // Box faces: simple UV scaling based on world-ish size
        if (Math.abs(x) >= bWidth/2 - 0.01) {
          uv.setXY(i, z / 6, y / 6);
        } else if (Math.abs(z) >= bDepth/2 - 0.01) {
          uv.setXY(i, x / 6, y / 6);
        } else {
          uv.setXY(i, x / 6, z / 6);
        }
      }
      var bMesh = new THREE.Mesh(bGeo, mats[(bi / step) % mats.length]);
      bMesh.position.set(bx, bBase + bTall / 2, bz);
      bMesh.rotation.y = bYaw; bMesh.castShadow = true; bMesh.receiveShadow = true;
      scene.add(bMesh);
    }
  }

  /* `row` is the hour's row from the sky (TIME_OF_DAY in 32-sky.js) while the
     sky is the physical one, and null under the dome. A change of hour only
     sets uniforms of materials that are already built; what is built anew
     (the buildings' three materials, the tunnel's second one) is built on a
     change of tier. */
  function setHour(row) {
    var on = !!row, sm = on ? seaDeep : seaBuilt;
    if (on) seaMat.color.copy(srgb(sm.color)); else seaMat.color.copy(sm.color);
    seaMat.roughness = sm.roughness;
    seaMat.metalness = sm.metalness;
    seaMat.envMapIntensity = sm.envMapIntensity;
    tunnelMesh.material = on ? tunnelLamplit : tunnelBuilt;
    shadeMesh.visible = on;
    lampMesh.visible = on;
    /* the water takes no shadow under the physical sky: what it shows there
       is a reflection, and the shadow of a tower 300 m long, in the metre
       wide texels of the last cascade, lay on it as a dark staircase */
    sea.receiveShadow = !on;
    /* Lit windows. The map is on the three materials only while the sky is
       the physical one, so under the dome each is the material it was built
       as; putting it on or taking it off builds the three again, which
       happens on a change of tier and never on a change of hour. */
    var lit = (on && row.windows) || 0, wc = MONACO_PHYSICAL.windows;
    for (var m = 0; m < mats.length; m++) {
      var want = on ? windowLight : null;
      if (mats[m].emissiveMap !== want) { mats[m].emissiveMap = want; mats[m].needsUpdate = true; }
      mats[m].emissive.setRGB(wc[0] * lit, wc[1] * lit, wc[2] * lit);
    }
    var fm = street.facadeMat, fwant = on ? street.facadeLight : null;
    if (fm.emissiveMap !== fwant) { fm.emissiveMap = fwant; fm.needsUpdate = true; }
    fm.emissive.setRGB(wc[0] * lit, wc[1] * lit, wc[2] * lit);
  }
  return { setHour: setHour, tunnel: [tunnelStart, tunnelEnd] };
}

/* MONACO AS IT LOOKS FROM THE COCKPIT. The onboard lap is a corridor: catch
   fences on the barriers, the fronts of the apartment blocks right behind the
   pavement, the town climbing the hill behind them to the cliffs, palms on
   the pavements and temporary stands on the quays. Each kind is one merged
   mesh, so the whole of it is a handful of draw calls. Monaco only.

   `tunS` and `tunE` are the tunnel's first and last samples: no fence, front
   or palm under the roof. Returns the facade material and its lit windows,
   for setHour. */
var MONACO_FRONTS = [0xeadcc0, 0xdcb987, 0xe2ad8f, 0xefe3ad, 0xf1eee6, 0xcf9474, 0xdcdad3, 0xe6c9a8];

function buildMonacoStreetscape(track, scene, tunS, tunE, plan) {
  var n = track.n, ds = track.ds, rnd = mulberry32(7719), skirt = trackSkirt(track);
  var k, s;
  function covered(i) { return i >= tunS - 6 && i <= tunE + 6; }
  /* a wall from a0-a1 (bottom) up to b1-b0 (top); the facade material is
     double sided, so its winding does not matter */
  function wall(rb, a0, a1, b1, b0, u0, u1, v0, v1, col) {
    rb.quad(a0, a1, b1, b0, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], col);
  }
  function up(p, h) { return vec(p.x, p.y + h, p.z); }

  /* ---- catch fences: mesh from the barrier top to 4.3 m, then leaning
     0.7 m in over the road to 5.1 m, with a post every 4 m ---- */
  var fence = new RibbonBuilder(), posts = new RibbonBuilder();
  var postCol = srgb(0x3b3f45), fenceCol = new THREE.Color(1, 1, 1);
  var postEvery = Math.max(1, Math.round(4 / ds));
  for (s = 0; s < 2; s++) {
    var sg = s ? 1 : -1, along = 0;
    for (k = 0; k < n; k++) {
      var k2 = (k + 1) % n;
      along += ds;
      if (covered(k) || covered(k2)) continue;
      var off = sg * (WALL_HALF + 0.12), lean = sg * (WALL_HALF - 0.6);
      var a0 = edgeY(track, k, off, 1.25), a1 = edgeY(track, k2, off, 1.25);
      var m0 = edgeY(track, k, off, 4.3), m1 = edgeY(track, k2, off, 4.3);
      var t0 = edgeY(track, k, lean, 5.1), t1 = edgeY(track, k2, lean, 5.1);
      var u0 = (along - ds) / 0.5, u1 = along / 0.5;
      wall(fence, a0, a1, m1, m0, u0, u1, 0, 6.1, fenceCol);
      wall(fence, m0, m1, t1, t0, u0, u1, 6.1, 8.2, fenceCol);
      if (k % postEvery === 0) {
        /* a post: two thin faces across each other, up the fence and over */
        var f = track.fwd[k], w = 0.07;
        var px = vec(f.x * w, 0, f.z * w);
        var b0 = edgeY(track, k, off, 1.2), b1 = edgeY(track, k, off, 4.3), b2 = edgeY(track, k, lean, 5.15);
        posts.quad(b0.clone().sub(px), b0.clone().add(px), b1.clone().add(px), b1.clone().sub(px), [[0, 0], [1, 0], [1, 1], [0, 1]], postCol);
        posts.quad(b1.clone().sub(px), b1.clone().add(px), b2.clone().add(px), b2.clone().sub(px), [[0, 0], [1, 0], [1, 1], [0, 1]], postCol);
        var pl = track.lat[k], ly = vec(pl.x * w, 0, pl.z * w);
        posts.quad(b0.clone().sub(ly), b0.clone().add(ly), b1.clone().add(ly), b1.clone().sub(ly), [[0, 0], [1, 0], [1, 1], [0, 1]], postCol);
      }
    }
  }
  var fenceTex = texFromCanvas(makeFenceTex(), 1, 1);
  var fenceMesh = new THREE.Mesh(fence.geometry(), new THREE.MeshStandardMaterial({
    map: fenceTex, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    roughness: 0.6, metalness: 0.4 }));
  fenceMesh.renderOrder = 1;
  scene.add(fenceMesh);
  var postMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.5, side: THREE.DoubleSide });
  scene.add(new THREE.Mesh(posts.geometry(), postMat));

  /* ---- street fronts: blocks 14 to 32 m long behind the pavement, where
     the pavement is at least 6 m wide (so not halfway to another road, not
     at the water, not on the inside of a tight bend) ---- */
  var facade = new RibbonBuilder();
  var pal = MONACO_FRONTS.map(srgb), roofCol = srgb(0x8f6f5c), FT = 12;   /* the texture is 12 m square */
  var roofUV = [0.01, 0.01];
  function box(rb, cx, cz, yaw, w, d, y0, y1, col) {
    var c = dcos(yaw), sn = dsin(yaw), hw = w / 2, hd = d / 2, P = [];
    var L = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
    for (var q = 0; q < 4; q++) P.push(vec(cx + L[q][0] * c + L[q][1] * sn, y0, cz - L[q][0] * sn + L[q][1] * c));
    for (q = 0; q < 4; q++) {
      var A = P[q], B = P[(q + 1) % 4], len = q % 2 ? d : w;
      wall(rb, A, B, up(B, y1 - y0), up(A, y1 - y0), 0, len / FT, 0, (y1 - y0) / FT, col);
    }
    rb.quad(up(P[0], y1 - y0), up(P[1], y1 - y0), up(P[2], y1 - y0), up(P[3], y1 - y0), [roofUV, roofUV, roofUV, roofUV], roofCol);
  }
  for (s = 0; s < 2; s++) {
    var sgn = s ? 1 : -1, i = 0;
    while (i < n - 2) {
      var len = Math.max(3, Math.round((14 + rnd() * 18) / ds));
      var end = Math.min(n - 1, i + len);
      var H = 12 + rnd() * 14 + (rnd() < 0.15 ? 16 : 0);
      var col = pal[Math.floor(rnd() * pal.length)];
      var depth = 10 + rnd() * 6, setBack = 2.5 + rnd() * 5;
      var minSk = Infinity, ok = true;
      for (k = i; k <= end; k++) { minSk = Math.min(minSk, skirt[s][k]); if (covered(k) || plan.skipFront(s, k)) ok = false; }
      ok = ok && minSk >= 6;
      var fo = WALL_HALF + Math.min(minSk - 0.5, setBack);
      for (k = i; ok && k <= end; k += 2) {
        var bp = track.p[k], bl = track.lat[k];
        var bx = bp.x + bl.x * sgn * (fo + depth), bz = bp.z + bl.z * sgn * (fo + depth);
        var fx = bp.x + bl.x * sgn * fo, fz = bp.z + bl.z * sgn * fo;
        if (monacoInWater(bx, bz) || monacoInWater(fx, fz) || monacoShoreDist(fx, fz) < 3) ok = false;
        else if (!roadClear(track, bx, bz, WALL_HALF + 3) || !roadClear(track, fx, fz, WALL_HALF + 1.5)) ok = false;
      }
      if (ok) {
        var dist = 0;
        for (k = i; k < end; k++) {
          var F0 = edgeY(track, k, sgn * fo, -0.6), F1 = edgeY(track, k + 1, sgn * fo, -0.6);
          var B0 = edgeY(track, k, sgn * (fo + depth), -0.6), B1 = edgeY(track, k + 1, sgn * (fo + depth), -0.6);
          B0.y = F0.y; B1.y = F1.y;
          var ua = dist / FT, ub = (dist + ds) / FT;
          wall(facade, F0, F1, up(F1, H), up(F0, H), ua, ub, 0, H / FT, col);
          wall(facade, B0, B1, up(B1, H), up(B0, H), ua, ub, 0, H / FT, col);
          facade.quad(up(F0, H), up(F1, H), up(B1, H), up(B0, H), [roofUV, roofUV, roofUV, roofUV], roofCol);
          dist += ds;
        }
        var Fa = edgeY(track, i, sgn * fo, -0.6), Ba = edgeY(track, i, sgn * (fo + depth), -0.6); Ba.y = Fa.y;
        var Fb = edgeY(track, end, sgn * fo, -0.6), Bb = edgeY(track, end, sgn * (fo + depth), -0.6); Bb.y = Fb.y;
        wall(facade, Fa, Ba, up(Ba, H), up(Fa, H), 0, depth / FT, 0, H / FT, col);
        wall(facade, Fb, Bb, up(Bb, H), up(Fb, H), 0, depth / FT, 0, H / FT, col);
      }
      i = end + (rnd() < 0.25 ? Math.max(1, Math.round(4 / ds)) : 0);   /* now and then a side street */
    }
  }

  /* ---- fronts over the tall retaining walls: where a pavement stops
     high above the town (the climb to Casino seen from the harbour road),
     its wall is a cliff of bare stone 50 m high. Monaco builds up those
     slopes, so the wall is given the fronts of the blocks stacked against
     it, 35 cm out from the stone. ---- */
  for (s = 0; s < 2; s++) {
    var sw = s ? 1 : -1, sdist = 0, scol = pal[0];
    for (k = 0; k < n; k++) {
      var kk = (k + 1) % n;
      sdist += ds;
      if (k % 9 === 0) scol = pal[Math.floor(rnd() * pal.length)];
      var o0 = sw * (WALL_HALF + skirt[s][k] + 0.35), o1 = sw * (WALL_HALF + skirt[s][kk] + 0.35);
      var t0 = edgeY(track, k, o0, -0.85), t1 = edgeY(track, kk, o1, -0.85);
      if (t0.y < 6 || t1.y < 6 || skirt[s][k] >= VERGE - 0.5) continue;
      var g0 = t0.clone(), g1 = t1.clone(); g0.y = -10; g1.y = -10;
      wall(facade, g0, g1, t1, t0, (sdist - ds) / FT, sdist / FT, 0, (t0.y + 10) / FT, scol);
    }
  }

  /* ---- the town up the hill: blocks on a grid, taller the further they
     stand from the water, so the skyline climbs as it does behind the
     harbour. Kept clear of the circuit and its fronts. ---- */
  var minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, cx = 0, cz = 0;
  for (k = 0; k < n; k++) {
    var tp = track.p[k];
    minX = Math.min(minX, tp.x); maxX = Math.max(maxX, tp.x); minZ = Math.min(minZ, tp.z); maxZ = Math.max(maxZ, tp.z);
    cx += tp.x / n; cz += tp.z / n;
  }
  var STEP = 30;
  for (var gx = minX - 420; gx <= maxX + 420; gx += STEP) {
    for (var gz = minZ - 420; gz <= maxZ + 420; gz += STEP) {
      if (rnd() < 0.18) continue;
      var hx = gx + (rnd() - 0.5) * 8, hz = gz + (rnd() - 0.5) * 8;
      if (monacoInWater(hx, hz)) continue;
      var shore = monacoShoreDist(hx, hz);
      if (shore < 22) continue;
      if (!roadClear(track, hx, hz, WALL_HALF + 34)) continue;
      if (plan.blocks(hx, hz, 14)) continue;
      var climb = clamp((shore - 70) * 0.28, 0, 150);
      var hw2 = 14 + rnd() * 10, hd2 = 12 + rnd() * 8;
      box(facade, hx, hz, rnd() * 0.4 - 0.2, hw2, hd2, -10, 4 + rnd() * 26 + climb, pal[Math.floor(rnd() * pal.length)]);
    }
  }
  /* the lit windows: the same windows as makeFacadeTex, some of them lit */
  var facadeLight = texFromCanvas(makeFacadeLightTex(), 1, 1);
  var facadeMat = new THREE.MeshStandardMaterial({
    map: texFromCanvas(makeFacadeTex(), 1, 1), vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  var facadeMesh = new THREE.Mesh(facade.geometry(), facadeMat);
  facadeMesh.castShadow = true; facadeMesh.receiveShadow = true;
  scene.add(facadeMesh);

  /* ---- the cliffs behind the town (Tete de Chien, Mont Agel): a jagged
     ridge on the land side, 1.6 to 2.2 km out, lost in the haze ---- */
  var wx = 0, wz = 0, wn = 0;
  for (k = 0; k < MONACO_WATER.length; k++) {
    var wp = MONACO_WATER[k];
    if (wp[0] < 1000 && wp[1] > -700) { wx += wp[0]; wz += wp[1]; wn++; }
  }
  var inland = datan2(cx - wx / wn, cz - wz / wn);   /* from the sea to the town */
  var ridge = new RibbonBuilder(), SEG = 48, prev = null;
  for (k = 0; k <= SEG; k++) {
    var ang = inland + (k / SEG - 0.5) * 3.0;
    var r = 1650 + rnd() * 300, h = 220 + rnd() * 120 + 160 * dsin(k * 0.37) * dsin(k * 0.11 + 1);
    var dirx = dsin(ang), dirz = dcos(ang);
    var foot = vec(cx + dirx * (r - 260), -10, cz + dirz * (r - 260));
    var crest = vec(cx + dirx * r, h, cz + dirz * r);
    if (prev) {
      ridge.quad(prev[0], foot, crest, prev[1], [[0, 0], [1, 0], [1, 1], [0, 1]], srgb(0x6f7466), srgb(0x9c9a8c));
    }
    prev = [foot, crest];
  }
  scene.add(new THREE.Mesh(ridge.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })));

  /* ---- palms on the pavement, and stands on the quays ---- */
  var palms = new RibbonBuilder(), stands = new RibbonBuilder(), steel = new RibbonBuilder();
  var steelCol = srgb(0x50545c), crowdCol = new THREE.Color(1, 1, 1);
  for (s = 0; s < 2; s++) {
    var sp = s ? 1 : -1, run = [];
    for (k = 0; k < n; k++) {
      if (covered(k)) { run = flushStand(run, sp, s); continue; }
      var sk = skirt[s][k], q = track.p[k], ql = track.lat[k];
      /* a palm where the pavement has room for one, every 12 m or so */
      if (sk >= 4 && k % Math.max(1, Math.round(12 / ds)) === 0 && rnd() < 0.55) {
        var po = WALL_HALF + 1.6 + rnd() * 1.2;
        var ppx = q.x + ql.x * sp * po, ppz = q.z + ql.z * sp * po;
        var ph = 8 + rnd() * 6, prot = rnd() * TAU;
        /* the crown is 0.62 of the palm's height across and must stay behind
           the barrier: on the inside of a tight bend (Mirabeau) a full size
           palm 2 m behind it hung its fronds over the road. So a palm is
           made smaller to fit, and left out where it would be a stump. */
        ph = Math.min(ph, (roadDistance(track, ppx, ppz) - WALL_HALF) * 2 / 0.62);
        if (ph >= 6 && !monacoInWater(ppx, ppz) && !plan.blocks(ppx, ppz, 1)) {
          pushCrossQuad(palms, ppx, edgeY(track, k, sp * po, -0.6).y, ppz, ph * 0.62, ph, prot);
        }
      }
      /* a stand where the pavement ends at the water 7 to 30 m out */
      var ex = q.x + ql.x * sp * (WALL_HALF + sk + 3), ez = q.z + ql.z * sp * (WALL_HALF + sk + 3);
      var afterTun = k > tunE && k < tunE + 220 / ds;   /* the harbour stays open out of the tunnel */
      if (sk >= 7 && sk <= 30 && !afterTun && monacoInWater(ex, ez)) run.push(k);
      else run = flushStand(run, sp, s);
    }
    flushStand(run, sp, s);
  }
  function flushStand(run, sp, s) {
    if (run.length * ds < 24) return [];
    var dist = 0;
    for (var j = 0; j + 1 < run.length; j++) {
      var a = run[j], b = run[j + 1];
      if (b !== a + 1) continue;
      var d = Math.min(8, skirt[s][a] - 2.5, skirt[s][b] - 2.5);
      var o0 = sp * (WALL_HALF + 1.4), o1 = sp * (WALL_HALF + 1.4 + d);
      var f0 = edgeY(track, a, o0, 1.4), f1 = edgeY(track, b, o0, 1.4);
      var r0 = edgeY(track, a, o1, 1.4 + d * 0.5), r1 = edgeY(track, b, o1, 1.4 + d * 0.5);
      var g0 = edgeY(track, a, o1, -0.6), g1 = edgeY(track, b, o1, -0.6);
      var slope = d * 1.12;
      stands.quad(f0, f1, r1, r0, [[dist / 6, 0], [(dist + ds) / 6, 0], [(dist + ds) / 6, slope / 3], [dist / 6, slope / 3]], crowdCol);
      steel.quad(g0, g1, r1, r0, [[0, 0], [1, 0], [1, 1], [0, 1]], steelCol);
      /* the front: from the pavement up to the first row */
      var fg0 = edgeY(track, a, o0, -0.6), fg1 = edgeY(track, b, o0, -0.6);
      steel.quad(fg0, fg1, f1, f0, [[0, 0], [1, 0], [1, 1], [0, 1]], steelCol);
      dist += ds;
    }
    return [];
  }
  var palmMesh = new THREE.Mesh(palms.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makePalmTex(), 1, 1, true), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 }));
  palmMesh.castShadow = true; palmMesh.receiveShadow = true;
  scene.add(palmMesh);
  var crowdMat = new THREE.MeshStandardMaterial({ map: texFromCanvas(makeCrowdTex(), 1, 1), side: THREE.DoubleSide, roughness: 1 });
  scene.add(new THREE.Mesh(stands.geometry(), crowdMat));
  scene.add(new THREE.Mesh(steel.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.3, side: THREE.DoubleSide })));

  return { facadeMat: facadeMat, facadeLight: facadeLight };
}

/* MONACO'S LANDMARKS, in lap order: the chapel at Sainte Devote, Casino
   Square (the casino behind its gardens, the grand hotel on the outside of
   the corner, the cafe on the way down), the Tabac kiosk, the swimming pool
   between the quay and the start straight, La Rascasse, and the Rock across
   the harbour with the palace and the cathedral on it. Laid out from the
   circuit's maps, not measured: each stands where the real one does
   relative to the corner, on ground the search in the notes found clear of
   every road. No lettering but the casino's, which was there before.

   monacoLandmarkPlan places them; the street fronts, the town on the hill
   and the older towers ask it where not to build. buildMonacoLandmarks
   draws them, in four merged meshes and two signs. */
function monacoLandmarkPlan(track) {
  var W = WALL_HALF, ds = track.ds, n = track.n, skirt = trackSkirt(track);
  function site(name, i, side, fo, d, L) {
    var p = track.p[i], f = track.fwd[i], l = track.lat[i], s = side > 0 ? 1 : 0;
    var i0 = Math.max(0, i - Math.ceil(L / ds) - 1), i1 = Math.min(n - 1, i + Math.ceil(L / ds) + 1);
    var minSk = Infinity;
    for (var k = i0; k <= i1; k++) minSk = Math.min(minSk, skirt[s][k]);
    var gy = groundY(track, i, side * fo) - 0.55;   /* the pavement's height there */
    return {
      name: name, i: i, side: side, fo: fo, d: d, L: L, i0: i0, i1: i1, gy: gy,
      /* past the pavement's edge a building stands on the town ground */
      base: fo + d > W + minSk - 0.5 ? -10 : gy - 0.1,
      /* a point `a` metres along the road and `o` metres back from the
         site's front, at height y */
      at: function (a, o, y) {
        var off = side * (fo + o);
        return vec(p.x + f.x * a + l.x * off, y, p.z + f.z * a + l.z * off);
      },
      /* the site's own (a, o) of a point on the ground */
      local: function (x, z) {
        var dx = x - p.x, dz = z - p.z;
        return [dx * f.x + dz * f.z, side * (dx * l.x + dz * l.z) - fo];
      },
      /* which way its front faces: towards the road */
      face: datan2(-side * l.x, -side * l.z)
    };
  }
  var sites = [
    site('chapel', 57, -1, W + 11, 9, 9),
    site('garden', 235, -1, W + 1.5, 20, 24),
    site('casino', 235, -1, W + 22, 24, 23),
    site('hotel', 238, 1, W + 3, 18, 30),
    site('cafe', 258, -1, W + 3, 14, 15),
    site('tabac', 655, -1, W + 1.5, 5, 4),
    site('pool', 689, -1, W + 2, 22, 25),
    site('rascasse', 803, 1, W + 1.5, 7, 8)
  ];
  /* the corner boards, placed before any of this (placeStreetSign) */
  var signs = track.signSpots || [];
  var byName = {};
  sites.forEach(function (st) { byName[st.name] = st; });
  /* the Rock: south of the harbour, its cliff 20 m back from the quay */
  var rock = { cx: 360, cz: 458, rx: 200, rz: 104 };
  return {
    sites: byName, rock: rock,
    /* whether a footprint of radius r at (x, z) would stand in one */
    blocks: function (x, z, r) {
      for (var g = 0; g < signs.length; g++) {
        var gx = x - signs[g].x, gz = z - signs[g].z, gr = r + signs[g].r;
        if (gx * gx + gz * gz < gr * gr) return true;
      }
      for (var q = 0; q < sites.length; q++) {
        var st = sites[q], lo = st.local(x, z);
        if (lo[0] > -st.L - r && lo[0] < st.L + r && lo[1] > -r - 2 && lo[1] < st.d + r) return true;
      }
      var ex = (x - rock.cx) / (rock.rx + r), ez = (z - rock.cz) / (rock.rz + r);
      return ex * ex + ez * ez < 1;
    },
    /* whether a street front on side s (0 is -lat) at sample k is in the way */
    skipFront: function (s, k) {
      for (var g = 0; g < signs.length; g++) {
        var sg = signs[g], dk = Math.abs(k - sg.k);
        if (dk > n / 2) dk = n - dk;
        if (sg.s === s && dk * ds <= sg.r + 4) return true;
      }
      for (var q = 0; q < sites.length; q++) {
        var st = sites[q];
        if ((st.side > 0 ? 1 : 0) === s && k >= st.i0 - 2 && k <= st.i1 + 2) return true;
      }
      return false;
    }
  };
}

function buildMonacoLandmarks(track, scene, plan) {
  var S = plan.sites, FT = 12;
  var grand = new RibbonBuilder();   /* stone fronts with arched windows */
  var plain = new RibbonBuilder();   /* roofs, domes, cliffs, lawns, awnings, water */
  var palms = new RibbonBuilder();
  var Z = [0.5, 0.5];
  function U4() { return [Z, Z, Z, Z]; }
  /* a block in a site's frame, a0..a1 along, o0..o1 back, y0..y1 up; on the
     stone texture its windows count their storeys from the pavement */
  function block(st, a0, a1, o0, o1, y0, y1, col, roof) {
    var P = [st.at(a0, o0, y0), st.at(a1, o0, y0), st.at(a1, o1, y0), st.at(a0, o1, y0)];
    var lens = [a1 - a0, o1 - o0, a1 - a0, o1 - o0];
    var v0 = (y0 - st.gy) / FT, v1 = (y1 - st.gy) / FT;
    for (var q = 0; q < 4; q++) {
      var A = P[q], B = P[(q + 1) % 4];
      grand.quad(A, B, vec(B.x, y1, B.z), vec(A.x, y1, A.z), [[0, v0], [lens[q] / FT, v0], [lens[q] / FT, v1], [0, v1]], col);
    }
    plain.quad(vec(P[0].x, y1, P[0].z), vec(P[1].x, y1, P[1].z), vec(P[2].x, y1, P[2].z), vec(P[3].x, y1, P[3].z), U4(), roof || col);
  }
  /* a solid in one colour, no windows */
  function slab(st, a0, a1, o0, o1, y0, y1, col) {
    var P = [st.at(a0, o0, y0), st.at(a1, o0, y0), st.at(a1, o1, y0), st.at(a0, o1, y0)];
    for (var q = 0; q < 4; q++) {
      var A = P[q], B = P[(q + 1) % 4];
      plain.quad(A, B, vec(B.x, y1, B.z), vec(A.x, y1, A.z), U4(), col);
    }
    plain.quad(vec(P[0].x, y1, P[0].z), vec(P[1].x, y1, P[1].z), vec(P[2].x, y1, P[2].z), vec(P[3].x, y1, P[3].z), U4(), col);
  }
  /* a roof sloping in by `inset` to height y1 (a mansard, or a pyramid when
     the inset meets in the middle) */
  function hip(st, a0, a1, o0, o1, y0, y1, inset, col) {
    var ia = Math.min(inset, (a1 - a0) / 2), io = Math.min(inset, (o1 - o0) / 2);
    var B = [st.at(a0, o0, y0), st.at(a1, o0, y0), st.at(a1, o1, y0), st.at(a0, o1, y0)];
    var T = [st.at(a0 + ia, o0 + io, y1), st.at(a1 - ia, o0 + io, y1), st.at(a1 - ia, o1 - io, y1), st.at(a0 + ia, o1 - io, y1)];
    for (var q = 0; q < 4; q++) plain.quad(B[q], B[(q + 1) % 4], T[(q + 1) % 4], T[q], U4(), col);
    plain.quad(T[0], T[1], T[2], T[3], U4(), col);
  }
  /* a gable roof, its ridge along the road */
  function gable(st, a0, a1, o0, o1, y0, y1, col) {
    var om = (o0 + o1) / 2;
    plain.quad(st.at(a0, o0, y0), st.at(a1, o0, y0), st.at(a1, om, y1), st.at(a0, om, y1), U4(), col);
    plain.quad(st.at(a0, o1, y0), st.at(a1, o1, y0), st.at(a1, om, y1), st.at(a0, om, y1), U4(), col);
    plain.tri(st.at(a0, o0, y0), st.at(a0, om, y1), st.at(a0, o1, y0), vec(0, 1, 0), Z, Z, Z, col);
    plain.tri(st.at(a1, o0, y0), st.at(a1, om, y1), st.at(a1, o1, y0), vec(0, 1, 0), Z, Z, Z, col);
  }
  /* a dome, centre c (a world point at its springing), radius r */
  function dome(c, r, col, lantern) {
    var SEG = 12, RING = 4, k, j;
    for (j = 0; j < RING; j++) {
      var e0 = (j / RING) * TAU / 4, e1 = ((j + 1) / RING) * TAU / 4;
      for (k = 0; k < SEG; k++) {
        var t0 = (k / SEG) * TAU, t1 = ((k + 1) / SEG) * TAU;
        var q = [[t0, e0], [t1, e0], [t1, e1], [t0, e1]].map(function (te) {
          return vec(c.x + r * dcos(te[1]) * dcos(te[0]), c.y + r * dsin(te[1]), c.z + r * dcos(te[1]) * dsin(te[0]));
        });
        plain.quad(q[0], q[1], q[2], q[3], U4(), col);
      }
    }
    if (lantern) {
      var lr = r * 0.18, top = c.y + r;
      for (k = 0; k < 6; k++) {
        var a0 = (k / 6) * TAU, a1 = ((k + 1) / 6) * TAU;
        plain.quad(vec(c.x + lr * dcos(a0), top - 0.3, c.z + lr * dsin(a0)), vec(c.x + lr * dcos(a1), top - 0.3, c.z + lr * dsin(a1)),
          vec(c.x + lr * dcos(a1), top + r * 0.35, c.z + lr * dsin(a1)), vec(c.x + lr * dcos(a0), top + r * 0.35, c.z + lr * dsin(a0)), U4(), lantern);
      }
    }
  }
  /* a striped awning on a front, from height y down and out over the pavement */
  function awning(st, a0, a1, o, y, out, cA, cB) {
    var STR = 1.2;
    for (var a = a0; a < a1 - 0.01; a += STR) {
      var b = Math.min(a1, a + STR), c = Math.round((a - a0) / STR) % 2 ? cB : cA;
      plain.quad(st.at(a, o, y), st.at(b, o, y), st.at(b, o - out, y - 0.9), st.at(a, o - out, y - 0.9), U4(), c);
    }
  }
  function lawn(st, a0, a1, o0, o1, col) {
    plain.quad(st.at(a0, o0, st.gy + 0.06), st.at(a1, o0, st.gy + 0.06), st.at(a1, o1, st.gy + 0.06), st.at(a0, o1, st.gy + 0.06), U4(), col);
  }

  var CREAM = srgb(0xf0e5cb), WHITE = srgb(0xf4efe4), OCHRE = srgb(0xe6cf9f), SLATE = srgb(0x596069);
  var VERD = srgb(0x5d8f7c), TERRA = srgb(0xb5653f), RED = srgb(0xb3262b), PAPER = srgb(0xf2eee6);
  var GRASS = srgb(0x5f8f3e), STONE = srgb(0xd9d2c4), WATER = srgb(0x2fa9cf);

  /* ---- Sainte Devote: the little chapel in the valley at the first corner ---- */
  var st = S.chapel, g = st.gy;
  block(st, -8, 5, 1, 8, st.base, g + 7, OCHRE);
  gable(st, -8.4, 5.4, 0.6, 8.4, g + 7, g + 10, TERRA);
  block(st, 5, 8.5, 2.5, 6.5, st.base, g + 14, OCHRE);
  hip(st, 5, 8.5, 2.5, 6.5, g + 14, g + 17, 9, TERRA);

  /* ---- Casino Square ---- */
  st = S.garden; g = st.gy;
  lawn(st, -22, 22, 1, 19, GRASS);
  var fc = st.at(0, 10, g + 0.1);
  for (var k = 0; k < 16; k++) {   /* the fountain: a ring of stone and its water */
    var t0 = (k / 16) * TAU, t1 = ((k + 1) / 16) * TAU;
    var r0 = vec(fc.x + 6 * dcos(t0), fc.y, fc.z + 6 * dsin(t0)), r1 = vec(fc.x + 6 * dcos(t1), fc.y, fc.z + 6 * dsin(t1));
    plain.quad(r0, r1, vec(r1.x, fc.y + 0.7, r1.z), vec(r0.x, fc.y + 0.7, r0.z), U4(), STONE);
    plain.tri(vec(fc.x, fc.y + 0.5, fc.z), vec(r0.x, fc.y + 0.5, r0.z), vec(r1.x, fc.y + 0.5, r1.z), vec(0, 1, 0), Z, Z, Z, WATER);
  }
  for (k = -1; k <= 1; k += 2) {
    for (var pj = 0; pj < 4; pj++) {
      /* the site is laid out along the road's direction at its middle, but
         the square bends: so each palm is kept, crown and all, behind the
         barrier, as on the pavements */
      var pp = st.at(-18 + pj * 12, k > 0 ? 3 : 17, 0), gh = Math.min(10.5, (roadDistance(track, pp.x, pp.z) - WALL_HALF) * 2 / 0.62);
      if (gh >= 6) pushCrossQuad(palms, pp.x, g, pp.z, gh * 0.62, gh, pj * 0.7);
    }
  }
  /* the casino: a terrace, the long front, two towers with green roofs
     and a domed pavilion in the middle */
  st = S.casino; g = st.gy;
  slab(st, -22, 22, 0, 7, st.base, g + 1.2, STONE);
  block(st, -20, 20, 6, 24, st.base, g + 14, CREAM);
  hip(st, -20, 20, 6, 24, g + 14, g + 17.5, 3, SLATE);
  for (k = -1; k <= 1; k += 2) {
    block(st, k * 20 - 3.5, k * 20 + 3.5, 3, 11, st.base, g + 22, CREAM);
    hip(st, k * 20 - 3.5, k * 20 + 3.5, 3, 11, g + 22, g + 28, 9, VERD);
  }
  block(st, -7, 7, 3, 12, st.base, g + 17, CREAM);
  dome(st.at(0, 12, g + 17.5), 5.5, VERD, CREAM);
  /* the sign it has always had, on the pavilion's front */
  var casSign = new THREE.Mesh(new THREE.PlaneGeometry(13, 1.9), new THREE.MeshBasicMaterial({
    map: texFromCanvas(makeSignTex('CASINO DE MONTE-CARLO', '#ff8000', '#1c1b22', '#ffffff'), 1, 1, true) }));
  var sp = st.at(0, 2.9, g + 11.5);
  casSign.position.copy(sp); casSign.rotation.y = st.face;
  scene.add(casSign);
  /* the grand hotel on the outside of the corner: white, a slate mansard,
     a cupola at each end and awnings over the ground floor */
  st = S.hotel; g = st.gy;
  block(st, -30, 30, 0, 18, st.base, g + 20, WHITE);
  hip(st, -30, 30, 0, 18, g + 20, g + 25, 3, SLATE);
  dome(st.at(-27, 4, g + 25), 3, SLATE, WHITE);
  dome(st.at(27, 4, g + 25), 3, SLATE, WHITE);
  awning(st, -28, 28, 0, g + 3.6, 1.6, RED, PAPER);
  /* the cafe on the way down to Mirabeau */
  st = S.cafe; g = st.gy;
  block(st, -15, 15, 0, 14, st.base, g + 9, CREAM);
  hip(st, -15, 15, 0, 14, g + 9, g + 11, 2, SLATE);
  dome(st.at(-11, 5, g + 11), 3.2, VERD, CREAM);
  awning(st, -14, 14, 0, g + 3.4, 2.2, RED, RED);

  /* ---- Tabac: the kiosk on the outside of the corner ---- */
  st = S.tabac; g = st.gy;
  slab(st, -3, 3, 0.4, 4.4, st.base, g + 3.2, srgb(0x2f5d3a));
  awning(st, -3.2, 3.2, 0.4, g + 2.9, 1.3, RED, PAPER);
  var tabSign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({
    map: texFromCanvas(makeSignTex('TABAC', '#c8102e', '#ffffff', '#ffffff'), 1, 1, true) }));
  tabSign.position.copy(st.at(0, 0.3, g + 3.7)); tabSign.rotation.y = st.face;
  scene.add(tabSign);

  /* ---- the swimming pool: a deck, the water and its lanes, and a diving
     tower at the far end ---- */
  st = S.pool; g = st.gy;
  lawn(st, -25, 25, 0, 22, STONE);
  plain.quad(st.at(-20, 4, g + 0.1), st.at(20, 4, g + 0.1), st.at(20, 18, g + 0.1), st.at(-20, 18, g + 0.1), U4(), WATER);
  for (k = 1; k < 6; k++) {
    var lo = 4 + k * 14 / 6;
    plain.quad(st.at(-20, lo - 0.1, g + 0.12), st.at(20, lo - 0.1, g + 0.12), st.at(20, lo + 0.1, g + 0.12), st.at(-20, lo + 0.1, g + 0.12), U4(), WHITE);
  }
  slab(st, 21, 22, 6, 7, g, g + 10, STONE);
  slab(st, 21, 22, 13, 14, g, g + 10, STONE);
  slab(st, 19, 23, 5.5, 14.5, g + 10, g + 10.5, STONE);
  slab(st, 19.5, 21, 8, 12, g + 5, g + 5.4, STONE);
  /* a low stand along the back */
  plain.quad(st.at(-24, 19, g), st.at(24, 19, g), st.at(24, 22, g + 3), st.at(-24, 22, g + 3), U4(), srgb(0x3d6fa8));

  /* ---- La Rascasse: the bar on the outside of the corner ---- */
  st = S.rascasse; g = st.gy;
  block(st, -8, 8, 0.5, 7, st.base, g + 7, srgb(0xdca46a), TERRA);
  awning(st, -7.5, 7.5, 0.5, g + 3.3, 1.4, srgb(0x1d4f8c), PAPER);

  /* ---- the Rock: cliffs up to a plateau 60 m over the harbour, the palace
     on its harbour edge and the cathedral behind ---- */
  var R = plan.rock, RN = 40, ring = [], TOP = 58, rnd = mulberry32(5150);
  for (k = 0; k < RN; k++) {
    var th = (k / RN) * TAU, wob = 0.88 + rnd() * 0.22;
    ring.push([R.cx + R.rx * wob * dcos(th), R.cz + R.rz * wob * dsin(th), TOP + (rnd() - 0.5) * 6]);
  }
  /* each face dark at its foot and lighter limestone at its top (the quad's
     second colour goes to its second and third corners), and a ledge of
     scrub a third of the way up, set back */
  var foots = [srgb(0x5f584c), srgb(0x6d6455), srgb(0x564f45)], tops = [srgb(0xb3a68a), srgb(0x9f9379), srgb(0xc2b597)];
  var green = srgb(0x55703f), scrub = srgb(0x4d6236);
  var mid = vec(R.cx, TOP, R.cz);
  for (k = 0; k < RN; k++) {
    var A = ring[k], B = ring[(k + 1) % RN], LY = 12 + (k % 3) * 3, IN = 0.96;
    var Ai = [R.cx + (A[0] - R.cx) * IN, R.cz + (A[1] - R.cz) * IN], Bi = [R.cx + (B[0] - R.cx) * IN, R.cz + (B[1] - R.cz) * IN];
    plain.quad(vec(A[0], -10, A[1]), vec(A[0], LY, A[1]), vec(B[0], LY, B[1]), vec(B[0], -10, B[1]), U4(), foots[k % 3], tops[(k + 1) % 3]);
    plain.quad(vec(A[0], LY, A[1]), vec(Ai[0], LY, Ai[1]), vec(Bi[0], LY, Bi[1]), vec(B[0], LY, B[1]), U4(), scrub);
    plain.quad(vec(Ai[0], LY, Ai[1]), vec(Ai[0], A[2], Ai[1]), vec(Bi[0], B[2], Bi[1]), vec(Bi[0], LY, Bi[1]), U4(), foots[(k + 1) % 3], tops[k % 3]);
    A = [Ai[0], Ai[1], A[2]]; B = [Bi[0], Bi[1], B[2]];
    plain.tri(mid, vec(A[0], A[2], A[1]), vec(B[0], B[2], B[1]), vec(0, 1, 0), Z, Z, Z, green);
  }
  /* a site on the plateau, facing the harbour (north, -z) */
  function rockSite(cx, cz, w) {
    return {
      gy: TOP, base: TOP - 4,
      at: function (a, o, y) { return vec(cx + a, y, cz - w + o); }
    };
  }
  var pal = rockSite(R.cx - 70, R.cz - R.rz * 0.7, 0);
  block(pal, -45, 45, 0, 34, pal.base, TOP + 14, srgb(0xe8cfa0), srgb(0xb9a07a));
  for (k = -44; k < 45; k += 4) slab(pal, k, k + 2, 0, 1.2, TOP + 14, TOP + 15.4, srgb(0xe8cfa0));   /* battlements */
  block(pal, -6, 2, 2, 10, pal.base, TOP + 27, srgb(0xe8cfa0));
  for (k = -6; k < 2; k += 2.7) slab(pal, k, k + 1.4, 2, 3, TOP + 27, TOP + 28.5, srgb(0xe8cfa0));
  var cat = rockSite(R.cx + 55, R.cz - R.rz * 0.45, 0);
  block(cat, -17, 17, 0, 16, cat.base, TOP + 18, srgb(0xf3efe5));
  gable(cat, -17.4, 17.4, -0.4, 16.4, TOP + 18, TOP + 23, srgb(0xc7beb0));
  dome(vec(cat.at(17, 8, 0).x, TOP + 14, cat.at(17, 8, 0).z), 7.5, srgb(0xc7beb0));
  /* the old town on the rest of the plateau */
  var houses = [srgb(0xead9b4), srgb(0xe7b58c), srgb(0xf1ecdf), srgb(0xdcc08f), srgb(0xe9cfae)];
  for (k = 0; k < 26; k++) {
    var hx = R.cx + (rnd() - 0.5) * R.rx * 1.4, hz = R.cz + (rnd() - 0.3) * R.rz * 1.1;
    var ee = (hx - R.cx) / (R.rx * 0.78), ez = (hz - R.cz) / (R.rz * 0.78);
    if (ee * ee + ez * ez > 1) continue;
    if (Math.abs(hx - (R.cx - 70)) < 55 && hz < R.cz - R.rz * 0.7 + 40) continue;   /* the palace */
    if (Math.abs(hx - (R.cx + 55)) < 30 && hz < R.cz - R.rz * 0.45 + 22) continue;   /* the cathedral */
    var hs = rockSite(hx, hz, 0), hw = 7 + rnd() * 6, hd = 6 + rnd() * 5;
    block(hs, -hw, hw, 0, hd * 2, hs.base, TOP + 9 + rnd() * 8, houses[k % houses.length], TERRA);
  }

  var grandMat = new THREE.MeshStandardMaterial({ map: texFromCanvas(makeGrandFrontTex(), 1, 1), vertexColors: true, roughness: 0.8, side: THREE.DoubleSide });
  var grandMesh = new THREE.Mesh(grand.geometry(), grandMat);
  var plainMesh = new THREE.Mesh(plain.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide }));
  var palmMesh = new THREE.Mesh(palms.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makePalmTex(), 1, 1, true), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 }));
  [grandMesh, plainMesh, palmMesh].forEach(function (m) { m.castShadow = true; m.receiveShadow = true; scene.add(m); });
}

/* The stone fronts of the grand buildings: 12 m square, three storeys of
   4 m and four bays of 3 m. A rusticated ground floor, tall arched windows
   between pilasters, a cornice at each floor. Near white, so the vertex
   colour is the stone. */
function makeGrandFrontTex() {
  var S = 256, cv = makeCanvas(S, S), ctx = cv.getContext('2d'), px = S / 12;
  ctx.fillStyle = '#f5f0e6'; ctx.fillRect(0, 0, S, S);
  for (var f = 0; f < 3; f++) {
    var yTop = S - (f + 1) * 4 * px, yBot = S - f * 4 * px;   /* canvas y runs down; v runs up */
    if (f === 0) {
      ctx.strokeStyle = 'rgba(120,110,95,0.35)'; ctx.lineWidth = 1;
      for (var r = yTop + 8; r < yBot; r += 10) { ctx.beginPath(); ctx.moveTo(0, r); ctx.lineTo(S, r); ctx.stroke(); }
    }
    ctx.fillStyle = 'rgba(150,138,120,0.55)'; ctx.fillRect(0, yTop, S, 4);   /* cornice */
    for (var b = 0; b < 4; b++) {
      var x0 = b * 3 * px;
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(x0, yTop + 4, 5, yBot - yTop - 4);   /* pilaster */
      var wx = x0 + px * 0.85, ww = px * 1.3, wy = yTop + px * 0.9, wh = px * 2.6;
      ctx.fillStyle = '#8c8270';
      ctx.beginPath(); ctx.moveTo(wx - 2, wy + wh + 2); ctx.lineTo(wx - 2, wy + ww / 2);
      ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2 + 2, Math.PI, 0); ctx.lineTo(wx + ww + 2, wy + wh + 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = f === 0 ? '#3a3f46' : '#4a5664';
      ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + ww / 2);
      ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(wx + ww, wy + wh); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(wx + ww / 2 - 1, wy + 3, 2, wh - 3);   /* glazing bar */
    }
  }
  return cv;
}

/* The apartment fronts: 12 m square, four storeys of 3 m and four bays of
   3 m. Painted near white, so the vertex colour of each block is its paint;
   windows with open shutters, a balcony slab and rail under each. Its own
   generator, so it is the same on every load. */
function makeFacadeTex() {
  var S = 256, cv = makeCanvas(S, S), ctx = cv.getContext('2d'), rnd = mulberry32(3117);
  ctx.fillStyle = '#f3efe7'; ctx.fillRect(0, 0, S, S);
  for (var i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(rnd() * S, rnd() * S, 2 + rnd() * 6, 2 + rnd() * 6);
  }
  for (var fy = 0; fy < 4; fy++) {
    var y = fy * 64;
    /* a string course between storeys */
    ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(0, y + 60, S, 4);
    for (var bx = 0; bx < 4; bx++) {
      var x = bx * 64 + 19;
      ctx.fillStyle = '#7d8f80'; ctx.fillRect(x - 11, y + 12, 10, 38); ctx.fillRect(x + 27, y + 12, 10, 38);   /* shutters */
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      for (var sl = 0; sl < 38; sl += 4) { ctx.fillRect(x - 11, y + 12 + sl, 10, 1); ctx.fillRect(x + 27, y + 12 + sl, 10, 1); }
      ctx.fillStyle = '#e8e2d6'; ctx.fillRect(x - 2, y + 10, 30, 42);       /* frame */
      ctx.fillStyle = '#2c323a'; ctx.fillRect(x, y + 12, 26, 38);           /* glass */
      ctx.fillStyle = 'rgba(160,180,200,0.25)'; ctx.fillRect(x, y + 12, 12, 38);
      ctx.fillStyle = '#e8e2d6'; ctx.fillRect(x + 12, y + 12, 2, 38);
      ctx.fillStyle = '#b8b0a2'; ctx.fillRect(x - 6, y + 50, 38, 4);         /* balcony slab */
      ctx.fillStyle = '#3a3a3a';                                              /* rail */
      ctx.fillRect(x - 6, y + 40, 38, 2);
      for (var r = 0; r < 38; r += 4) ctx.fillRect(x - 6 + r, y + 40, 1, 10);
    }
  }
  return cv;
}

/* Which of those windows are lit, for the emissive map: the same 256 px
   square and the same window rectangles, mostly warm lamps. */
function makeFacadeLightTex() {
  var S = 256, cv = makeCanvas(S, S), ctx = cv.getContext('2d'), rnd = mulberry32(2203);
  ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, S, S);
  for (var fy = 0; fy < 4; fy++) {
    for (var bx = 0; bx < 4; bx++) {
      if (rnd() > 0.38) continue;
      ctx.fillStyle = rnd() < 0.85 ? '#ffcf8a' : '#bcd4ff';
      ctx.fillRect(bx * 64 + 19, fy * 64 + 12, 26, 38);
    }
  }
  return cv;
}

/* Diamond wire for the catch fences: half a metre square, the wire nearly
   opaque and the gaps nearly clear, so up close it reads as mesh and further
   off, where the mip levels average it, as a grey haze over the view. */
function makeFenceTex() {
  var S = 64, cv = makeCanvas(S, S), ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.fillStyle = 'rgba(70,74,80,0.06)'; ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = 'rgba(58,62,68,0.95)'; ctx.lineWidth = 2;
  for (var d = -S; d <= S * 2; d += 16) {
    ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + S, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(d, S); ctx.lineTo(d + S, 0); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(40,42,46,1)'; ctx.fillRect(0, 0, S, 2);   /* a straining wire */
  return cv;
}

/* Which windows of Monaco's buildings are lit, as light and not as paint: the
   emissive map of the three building materials under the physical sky.

   The building texture (makeBuildingTex in 10-core.js) is a wall 6 m square
   with windows 24 x 32 pixels on a grid of 32 x 40, the first at (8, 8).
   This canvas is the same size and covers 4 x 4 of those walls (its repeat
   is a quarter), so every window here is 6 x 8 pixels on a grid of 8 x 10
   and lies over a painted window. Over 24 m the lit ones do not repeat on
   every wall, and they are lit as rooms are: a storey that is mostly lit or
   mostly dark, and neighbours lit together, so that a building far away
   still shows bands and clusters where single windows have run together.

   Its own generator, so the pattern is the same on every load and takes
   nothing from Math.random. */
function makeWindowLightTex() {
  var s = 256, cv = makeCanvas(s, s), ctx = cv.getContext('2d'), rnd = mulberry32(1929);
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, s, s);
  for (var ty = 0; ty < 4; ty++) {
    for (var k = 0; k < 7; k++) {
      var busy = rnd() < 0.2 ? 0.30 : 0.06, run = 0, tone = '';
      for (var c = 0; c < 32; c++) {
        if (run > 0) run--;
        else if (rnd() < busy) {
          run = Math.floor(rnd() * 3);
          var b = 0.45 + 0.55 * rnd(), w = rnd();
          /* mostly warm lamps, a few cold screens */
          tone = w < 0.85 ? 'rgb(' + Math.round(255 * b) + ',' + Math.round((150 + 70 * w) * b) + ',' + Math.round((60 + 90 * w) * b) + ')'
            : 'rgb(' + Math.round(170 * b) + ',' + Math.round(205 * b) + ',' + Math.round(255 * b) + ')';
        } else continue;
        ctx.fillStyle = tone;
        ctx.fillRect(Math.floor(c / 8) * 64 + 2 + (c % 8) * 8, ty * 64 + 2 + k * 10, 6, 8);
      }
    }
  }
  return cv;
}

/* LAS VEGAS UNDER THE PHYSICAL SKY. What the Strip's lights are drawn at in
   the tier with the physical sky, at any hour; under the dome every one of
   them is a painted surface lit by the sun like any other, and nothing in
   the town glows.

   neon       the edge strips up the towers, the crown bands and the street
              lamps, as a multiple of their painted colour. The bloom passes
              what a pixel has above 3.0 in its strongest channel (BLOOM in
              40-game.js), so a strip at full colour times this glows.
   signs      the sign boards and crowns, the same way. Their dark ground
              stays dark and only the lettering and the border pass.
   sphere     the sphere's pattern. Its brightest bands pass the threshold
              and its darker ones stay under it, so it glows unevenly, as a
              screen of lamps does.
   windows    the colour of a lit window at its brightest, in linear light,
              before the hour's own strength (the `windows` of a row in
              TIME_OF_DAY_AT, 32-sky.js; an hour without one has none lit).
   ground     the town beyond the pavement at an hour with lit windows: its
              street lamps, as a multiple of their painted colour. */
var VEGAS_PHYSICAL = {
  neon: 5.0,
  signs: 4.5,
  sphere: 3.6,
  windows: [1.00, 0.80, 0.52],
  ground: 1.6
};

/* The control points (LAS_VEGAS_CONTROL) where the Strip starts and ends:
   the tall towers stand between them. */
var VEGAS_STRIP = [32, 37];

/* Invented names, none of them a real hotel, casino or sponsor. */
var VEGAS_NAMES = ['ZEPHYR', 'GOLD MESA', 'SILVER SAGE', 'COMET', 'DESERT STAR', 'ROYAL FLUSH',
  'TUMBLEWEED', 'NOVA', 'JACKRABBIT', 'LUCKY SEVEN', 'COYOTE', 'HALO'];
var VEGAS_NEON = [0xff2d95, 0x29e6ff, 0xffc81f, 0x8cff4f, 0xff7a1a, 0xb45cff];

/* One wall of a tower: from (ax, az) to (bx, bz), y0 to y1, turned so that
   it faces away from (cx, cz). quad() takes its normal from its winding, so
   the two ends are swapped when they would face inward, and the texture
   runs left to right as seen from outside either way. */
function vegasWall(rb, ax, az, bx, bz, y0, y1, cx, cz, uv, col) {
  var mx = (ax + bx) / 2 - cx, mz = (az + bz) / 2 - cz;
  /* the normal of a->b->top is (b - a) x up, which is (-(bz - az), 0, bx - ax) */
  if (-(bz - az) * mx + (bx - ax) * mz < 0) { var t = ax; ax = bx; bx = t; t = az; az = bz; bz = t; }
  rb.quad(vec(ax, y0, az), vec(bx, y0, bz), vec(bx, y1, bz), vec(ax, y1, az), uv, col);
}

/* A tower as a prism over the footprint `pts` ([x, z] pairs round it), from
   y0 to y1, with a flat roof. The facade texture is a wall TILE metres
   square, so a window is the same size on every tower. */
var VEGAS_TILE = 16;
function vegasPrism(rb, pts, y0, y1, col) {
  var cx = 0, cz = 0, k, n = pts.length, u = 0;
  for (k = 0; k < n; k++) { cx += pts[k][0] / n; cz += pts[k][1] / n; }
  for (k = 0; k < n; k++) {
    var a = pts[k], b = pts[(k + 1) % n];
    var len = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
    var u1 = u + len / VEGAS_TILE;
    vegasWall(rb, a[0], a[1], b[0], b[1], y0, y1, cx, cz,
      [[u, y0 / VEGAS_TILE], [u1, y0 / VEGAS_TILE], [u1, y1 / VEGAS_TILE], [u, y1 / VEGAS_TILE]], col);
    u = u1;
  }
  var c = vec(cx, y1, cz);
  for (k = 0; k < n; k++) {
    var p = vec(pts[k][0], y1, pts[k][1]), q = vec(pts[(k + 1) % n][0], y1, pts[(k + 1) % n][1]);
    var up = triNormal(c, p, q).y > 0;
    if (up) rb.tri(c, p, q, vec(0, 1, 0), [0, 0], [0, 0], [0, 0], col);
    else rb.tri(c, q, p, vec(0, 1, 0), [0, 0], [0, 0], [0, 0], col);
  }
}

/* A footprint: a rectangle w along `f` by d along `l`, or a regular polygon
   of `sides` round the same centre. */
function vegasFootprint(cx, cz, f, l, w, d, sides) {
  var pts = [], k;
  if (sides) {
    var r = Math.min(w, d) / 2, a0 = datan2(f.x, f.z);
    for (k = 0; k < sides; k++) {
      var a = a0 + (k + 0.5) * TAU / sides;
      pts.push([cx + dsin(a) * r, cz + dcos(a) * r]);
    }
    return pts;
  }
  var s = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  for (k = 0; k < 4; k++) {
    pts.push([cx + f.x * s[k][0] * w / 2 + l.x * s[k][1] * d / 2, cz + f.z * s[k][0] * w / 2 + l.z * s[k][1] * d / 2]);
  }
  return pts;
}

/* The sign boards and crowns, all on one texture: one name to a row, in
   the HUD's font, coloured letters and border on a dark ground. */
function makeVegasSignAtlas() {
  var w = 256, rowH = 64, n = VEGAS_NAMES.length, cv = makeCanvas(w, rowH * n), ctx = cv.getContext('2d');
  for (var k = 0; k < n; k++) {
    var y = k * rowH, c = '#' + ('00000' + VEGAS_NEON[k % VEGAS_NEON.length].toString(16)).slice(-6);
    ctx.fillStyle = '#120b18';
    ctx.fillRect(0, y, w, rowH);
    ctx.fillStyle = c;
    ctx.fillRect(0, y, w, 4); ctx.fillRect(0, y + rowH - 4, w, 4);
    ctx.fillRect(0, y, 4, rowH); ctx.fillRect(w - 4, y, 4, rowH);
    drawTextCenter(ctx, VEGAS_NAMES[k], w / 2, y + (rowH - GLYPH_H * 3) / 2, 3, k % 3 === 2 ? '#ffffff' : c, null, 1);
  }
  return cv;
}

/* The sphere's skin: broad bands of colour like a planet's, under a grid
   of dark dots, so that close to it reads as a screen of lamps. */
function makeSphereTex() {
  var w = 512, h = 256, cv = makeCanvas(w, h), ctx = cv.getContext('2d'), rnd = mulberry32(777);
  var g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.00, '#2b1060');
  g.addColorStop(0.22, '#ff3d8b');
  g.addColorStop(0.36, '#ffb13b');
  g.addColorStop(0.50, '#ffe66b');
  g.addColorStop(0.62, '#ff7a2f');
  g.addColorStop(0.78, '#c22d9a');
  g.addColorStop(1.00, '#24104f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  /* swirls: lighter and darker streaks along the bands */
  for (var k = 0; k < 140; k++) {
    var y = rnd() * h, x = rnd() * w, len = 40 + rnd() * 160;
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(40,0,60,0.22)';
    ctx.fillRect(x, y, len, 2 + rnd() * 5);
    if (x + len > w) ctx.fillRect(x - w, y, len, 2 + rnd() * 5);
  }
  ctx.fillStyle = 'rgba(8,4,16,0.55)';
  for (var dy = 0; dy < h; dy += 4) for (var dx = 0; dx < w; dx += 4) ctx.fillRect(dx + 3, dy + 3, 1, 1);
  return cv;
}

/* The town beyond the pavement, on the great ground plane: one block of
   80 m to a tile, with streets along two edges so the tiles meet as a grid,
   and roofs of different greys in between. `lights` paints the same tile as
   what is lit at night: lamps down the streets and a few windows. */
function makeVegasGroundTex(lights) {
  var s = 64, cv = makeCanvas(s, s), ctx = cv.getContext('2d'), rnd = mulberry32(lights ? 515 : 616);
  ctx.fillStyle = lights ? '#15141c' : '#57565c';
  ctx.fillRect(0, 0, s, s);
  for (var k = 0; k < 9; k++) {
    var x = 8 + Math.floor(rnd() * 44), y = 8 + Math.floor(rnd() * 44), w = 6 + Math.floor(rnd() * 14), h = 6 + Math.floor(rnd() * 14);
    if (lights) { if (rnd() < 0.5) { ctx.fillStyle = 'rgba(255,190,110,0.35)'; ctx.fillRect(x + 2, y + 2, 2, 2); } }
    else { var g = 66 + Math.floor(rnd() * 40); ctx.fillStyle = 'rgb(' + g + ',' + g + ',' + (g + 6) + ')'; ctx.fillRect(x, y, Math.min(w, 58 - x), Math.min(h, 58 - y)); }
  }
  if (lights) {
    ctx.fillStyle = '#ffd08a';
    for (var d = 2; d < s; d += 8) { ctx.fillRect(d, 2, 2, 2); ctx.fillRect(2, d, 2, 2); }
  } else {
    ctx.fillStyle = '#3c3c42';
    ctx.fillRect(0, 0, s, 6);
    ctx.fillRect(0, 0, 6, s);
  }
  return cv;
}

/* A palm: a thin trunk with a slight lean and a crown of fronds, on a
   transparent card for the crossed quads the trees use. */
function makePalmTex() {
  var w = 64, h = 128, cv = makeCanvas(w, h), ctx = cv.getContext('2d'), rnd = mulberry32(4242);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#6b4f33';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(32, h);
  ctx.quadraticCurveTo(28, 70, 33, 26);
  ctx.stroke();
  for (var k = 0; k < 9; k++) {
    var a = -Math.PI * 0.95 + k * Math.PI * 0.95 / 8 + (rnd() - 0.5) * 0.15;
    var len = 18 + rnd() * 10;
    ctx.strokeStyle = k % 2 ? '#3f7a34' : '#2f6429';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(33, 26);
    ctx.quadraticCurveTo(33 + dcos(a) * len * 0.6, 26 + dsin(a) * len * 0.6 - 6,
      33 + dcos(a) * len, 26 + dsin(a) * len * 0.4 + 8);
    ctx.stroke();
  }
  return cv;
}

/* THE STRIP. Towers of different heights and shapes down both sides of
   the Strip and lower blocks round the rest of the lap, sign boards and
   crowns with invented names, coloured strips up the towers' edges, street
   lamps and palms down the Strip, and one huge sphere beside the corner
   named for it. Flat ground, no sea, no tunnel.

   Cheap on purpose. The towers of each facade are one mesh, the glowing
   parts are one mesh, the signs are one mesh on one texture, and the lamp
   posts and the palms are one each, so the whole town is about a dozen
   draws however many towers it has. The posts and the palms are marked to
   stay out of the far shadow cascades (shadowReach, 33-shadows.js); the
   towers and the sphere are big enough to be in all four.

   The glowing parts are built twice over the same geometry: once as a
   painted surface the sun lights, for Retro and Modern, and once as a lamp,
   for the physical sky. setHour shows one or the other, so neither tier
   rebuilds a material on a change of hour, and under the dome the town is
   exactly a painted town. */
function buildLasVegasScenery(track, scene) {
  var n = track.n, i, k;
  var rnd = mulberry32(7007);

  function nearestTo(cp) {
    var best = 0, bestD = Infinity;
    for (var s = 0; s < n; s++) {
      var dx = track.p[s].x - cp[0], dz = track.p[s].z - cp[1], d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = s; }
    }
    return best;
  }
  var stripA = nearestTo(track.def.control[VEGAS_STRIP[0]]);
  var stripB = nearestTo(track.def.control[VEGAS_STRIP[1]]);
  function onStrip(s) { return stripA <= stripB ? (s >= stripA && s <= stripB) : (s >= stripA || s <= stripB); }

  /* clear of the circuit: every point at least `gap` from the centreline */
  function clearOf(pts, gap) {
    var g2 = gap * gap;
    for (var a = 0; a < pts.length; a++) {
      for (var s = 0; s < n; s += 2) {
        var dx = pts[a][0] - track.p[s].x, dz = pts[a][1] - track.p[s].z;
        if (dx * dx + dz * dz < g2) return false;
      }
    }
    return true;
  }

  /* --- the sphere, placed first so the towers can keep clear of it ------- */
  var sphereAt = null, sphereR = 0;
  for (k = 0; k < track.corners.length; k++) {
    if (track.corners[k].name !== 'THE GLOBE') continue;
    var si = track.corners[k].index;
    var inside = track.curv[si] > 0 ? 1 : -1;     /* +lat is the inside of a left hander */
    for (var R = 62; R >= 34 && !sphereAt; R -= 4) {
      var off = WALL_HALF + 26 + R;
      var sx = track.p[si].x + track.lat[si].x * inside * off, sz = track.p[si].z + track.lat[si].z * inside * off;
      if (clearOf([[sx, sz]], WALL_HALF + 22 + R)) { sphereAt = [sx, sz]; sphereR = R; }
    }
  }
  function clearOfSphere(pts, gap) {
    if (!sphereAt) return true;
    for (var a = 0; a < pts.length; a++) {
      var dx = pts[a][0] - sphereAt[0], dz = pts[a][1] - sphereAt[1];
      if (dx * dx + dz * dz < (sphereR + gap) * (sphereR + gap)) return false;
    }
    return true;
  }

  /* --- towers and blocks -------------------------------------------------- */
  var facades = [
    makeBuildingTex('#d8cfbf', '#1c2430'),
    makeBuildingTex('#c9a65e', '#2b1d0a'),
    makeBuildingTex('#8ea2b8', '#142233')
  ];
  var facadeRb = [new RibbonBuilder(), new RibbonBuilder(), new RibbonBuilder()];
  var neonRb = new RibbonBuilder();
  var signRb = new RibbonBuilder();
  var postRb = new RibbonBuilder();
  var palmRb = new RibbonBuilder();
  var signRows = VEGAS_NAMES.length, signNext = 0;
  var dark = srgb(0x2a2c33);

  function neonColour(m) { return srgb(VEGAS_NEON[m % VEGAS_NEON.length]); }

  /* a sign on the face of something, from (ax, az) to (bx, bz), facing away
     from (cx, cz), with the next name in the atlas */
  function addSign(ax, az, bx, bz, y0, y1, cx, cz) {
    var row = signNext++ % signRows;
    var v0 = 1 - (row + 1) / signRows, v1 = 1 - row / signRows;
    vegasWall(signRb, ax, az, bx, bz, y0, y1, cx, cz, [[0, v0], [1, v0], [1, v1], [0, v1]], WHITE_C);
  }

  /* glowing strips up the corners of a footprint, a band round its top, and
     sometimes a second band lower down */
  function addNeon(pts, y0, y1, colour, band2) {
    var cx = 0, cz = 0, m, np = pts.length;
    for (m = 0; m < np; m++) { cx += pts[m][0] / np; cz += pts[m][1] / np; }
    var nuv = [[0, 0], [1, 0], [1, 1], [0, 1]];
    var foot = Math.max(y0, 0) + 3;
    for (m = 0; m < np; m++) {
      var a = pts[m], b = pts[(m + 1) % np];
      var ex = b[0] - a[0], ez = b[1] - a[1], el = Math.sqrt(ex * ex + ez * ez);
      ex /= el; ez /= el;
      /* pushed 12 cm out from the wall so it never fights it for depth */
      var ox = (a[0] + b[0]) / 2 - cx, oz = (a[1] + b[1]) / 2 - cz, ol = Math.sqrt(ox * ox + oz * oz);
      ox = ox / ol * 0.12; oz = oz / ol * 0.12;
      /* the edge strip at this corner, on this face */
      if (np <= 4 || m % 2 === 0) {
        vegasWall(neonRb, a[0] + ox, a[1] + oz, a[0] + ex * 0.9 + ox, a[1] + ez * 0.9 + oz, foot, y1 - 0.5, cx, cz, nuv, colour);
        vegasWall(neonRb, b[0] - ex * 0.9 + ox, b[1] - ez * 0.9 + oz, b[0] + ox, b[1] + oz, foot, y1 - 0.5, cx, cz, nuv, colour);
      }
      vegasWall(neonRb, a[0] + ox, a[1] + oz, b[0] + ox, b[1] + oz, y1 - 2.4, y1 - 0.6, cx, cz, nuv, colour);
      if (band2) vegasWall(neonRb, a[0] + ox, a[1] + oz, b[0] + ox, b[1] + oz, band2, band2 + 1.2, cx, cz, nuv, colour);
    }
  }

  var towers = 0;
  function addTower(s, side, tall) {
    var p = track.p[s], f = track.fwd[s], l = track.lat[s];
    var w = tall ? 30 + rnd() * 16 : 24 + rnd() * 18;
    var d = tall ? 26 + rnd() * 16 : 18 + rnd() * 14;
    var h = tall ? 48 + rnd() * 125 : 14 + rnd() * 26;
    var off = WALL_HALF + (tall ? 14 : 18) + d / 2 + rnd() * 8;
    var cx = p.x + l.x * side * off, cz = p.z + l.z * side * off;
    var shape = rnd(), sides = (tall && shape > 0.72) ? 8 : 0;
    var pts = vegasFootprint(cx, cz, f, l, w, d, sides);
    if (!clearOf(pts, WALL_HALF + 8) || !clearOfSphere(pts, 14)) return;
    var mat = Math.floor(rnd() * 3);
    var shade = 0.82 + rnd() * 0.18, col = new THREE.Color(shade, shade, shade);
    var y0 = -12, colour = neonColour(Math.floor(rnd() * 97));
    if (tall && shape < 0.32) {
      /* a podium and a slimmer tower on it */
      var hp = 14 + rnd() * 10;
      vegasPrism(facadeRb[mat], pts, y0, hp, col);
      var up = vegasFootprint(cx - l.x * side * d * 0.12, cz - l.z * side * d * 0.12, f, l, w * 0.7, d * 0.7, 0);
      vegasPrism(facadeRb[(mat + 1) % 3], up, hp, h, col);
      addNeon(up, hp, h, colour, 0);
      addNeon(pts, y0, hp, neonColour(Math.floor(rnd() * 97)), 0);
    } else {
      vegasPrism(facadeRb[mat], pts, y0, h, col);
      if (tall || rnd() < 0.4) addNeon(pts, y0, h, colour, tall && rnd() < 0.5 ? 12 : 0);
    }
    /* the crown sign on the face towards the road */
    if (tall && rnd() < 0.75) {
      var sw = Math.min(w * 0.82, 34), shh = sw / 4, fy = h - 4 - shh;
      var fc = off - d / 2 - 0.3;
      var fx0 = p.x + l.x * side * fc, fz0 = p.z + l.z * side * fc;
      addSign(fx0 - f.x * sw / 2, fz0 - f.z * sw / 2, fx0 + f.x * sw / 2, fz0 + f.z * sw / 2, fy, fy + shh, cx, cz);
    }
    towers++;
  }

  /* the Strip: tall towers, close together, both sides */
  for (i = 0; i < n; i += 7) {
    if (!onStrip(i)) continue;
    addTower(i, 1, true);
    addTower((i + 3) % n, -1, true);
  }
  /* the rest of the lap: lower blocks, further apart, none round the grid
     where the stands are */
  for (i = 0; i < n; i += 12) {
    if (onStrip(i)) continue;
    var fromStart = Math.min(Math.abs(i - track.startIndex), n - Math.abs(i - track.startIndex));
    if (fromStart < 40) continue;
    addTower(i, 1, false);
    addTower((i + 6) % n, -1, false);
  }

  /* --- sign boards on pylons, angled to meet the traffic ------------------ */
  for (i = 0; i < n; i += 24) {
    var side = (i / 24) % 2 ? 1 : -1;
    var fs = Math.min(Math.abs(i - track.startIndex), n - Math.abs(i - track.startIndex));
    if (fs < 30) continue;
    var bp = track.p[i], bf = track.fwd[i], bl = track.lat[i];
    var boff = WALL_HALF + 7;
    var px = bp.x + bl.x * side * boff, pz = bp.z + bl.z * side * boff;
    if (!clearOf([[px, pz]], WALL_HALF + 5) || !clearOfSphere([[px, pz]], 8)) continue;
    vegasPrism(postRb, vegasFootprint(px, pz, bf, bl, 1.4, 1.4, 0), -1, 12, WHITE_C);
    /* The board faces back down the road, turned 40 degrees towards the
       middle of it, so a driver sees it on the approach; its back carries
       another name for the other way. (nx, nz) is the way the front faces,
       (ux, uz) runs along the board. */
    var bw = 18, bh = 4.5, ca = dcos(0.70), sa = dsin(0.70);
    var nx = -bf.x * ca - bl.x * side * sa, nz = -bf.z * ca - bl.z * side * sa;
    var ux = -nz, uz = nx;
    addSign(px - ux * bw / 2, pz - uz * bw / 2, px + ux * bw / 2, pz + uz * bw / 2, 12, 12 + bh,
      px - nx * 4, pz - nz * 4);
    addSign(px - ux * bw / 2 - nx * 0.4, pz - uz * bw / 2 - nz * 0.4, px + ux * bw / 2 - nx * 0.4, pz + uz * bw / 2 - nz * 0.4,
      12, 12 + bh, px + nx * 4, pz + nz * 4);
  }

  /* --- street lamps and palms down the Strip ------------------------------ */
  var warm = srgb(0xffe2b0);
  for (i = 0; i < n; i++) {
    if (!onStrip(i) || i % 3) continue;
    var lp = track.p[i], lf = track.fwd[i], ll = track.lat[i];
    for (var ls = -1; ls <= 1; ls += 2) {
      if (i % 6 === 0) {
        /* a lamp post: the post, an arm out over the runoff, a lamp */
        var lo = WALL_HALF + 1.2;
        var lx = lp.x + ll.x * ls * lo, lz = lp.z + ll.z * ls * lo;
        vegasPrism(postRb, vegasFootprint(lx, lz, lf, ll, 0.35, 0.35, 0), -0.6, 10, WHITE_C);
        var ax2 = lp.x + ll.x * ls * (lo - 3.2), az2 = lp.z + ll.z * ls * (lo - 3.2);
        vegasPrism(postRb, vegasFootprint((lx + ax2) / 2, (lz + az2) / 2, ll, lf, 3.2, 0.25, 0), 9.75, 10, WHITE_C);
        vegasPrism(neonRb, vegasFootprint(ax2, az2, lf, ll, 1.6, 0.6, 0), 9.4, 9.75, warm);
      } else if (i % 6 === 3) {
        /* a palm between two lamps */
        var po = WALL_HALF + 3.5 + rnd() * 2.5;
        var hgt = 11 + rnd() * 5;
        pushCrossQuad(palmRb, lp.x + ll.x * ls * po, groundY(track, i, ls * po) - 0.3, lp.z + ll.z * ls * po, hgt * 0.55, hgt, rnd() * TAU);
      }
    }
  }

  /* --- meshes -------------------------------------------------------------- */
  var mats = [];
  for (k = 0; k < 3; k++) {
    var fm = new THREE.MeshStandardMaterial({ map: texFromCanvas(facades[k], 1, 1, true), vertexColors: true, roughness: 0.62, metalness: 0.15 });
    mats.push(fm);
    var fmesh = new THREE.Mesh(facadeRb[k].geometry(), fm);
    fmesh.castShadow = true; fmesh.receiveShadow = true;
    scene.add(fmesh);
  }
  var windowLight = new THREE.CanvasTexture(makeWindowLightTex());
  windowLight.wrapS = windowLight.wrapT = THREE.RepeatWrapping;
  windowLight.repeat.set(0.25, 0.25);

  var neonGeo = neonRb.geometry();
  var neonDay = new THREE.Mesh(neonGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.1 }));
  var neonLit = new THREE.Mesh(neonGeo, new THREE.MeshBasicMaterial({ vertexColors: true }));
  neonLit.material.color.setScalar(VEGAS_PHYSICAL.neon);
  neonLit.visible = false;
  scene.add(neonDay); scene.add(neonLit);

  var signMat = new THREE.MeshBasicMaterial({ map: texFromCanvas(makeVegasSignAtlas(), 1, 1, true), vertexColors: true });
  var signs = new THREE.Mesh(signRb.geometry(), signMat);
  scene.add(signs);

  var posts = new THREE.Mesh(postRb.geometry(), new THREE.MeshStandardMaterial({ color: dark, roughness: 0.6, metalness: 0.4 }));
  posts.castShadow = true; posts.receiveShadow = true;
  posts.userData.shadowReach = 2;
  scene.add(posts);

  var palms = new THREE.Mesh(palmRb.geometry(), new THREE.MeshStandardMaterial({
    map: texFromCanvas(makePalmTex(), 1, 1, true), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1.0, metalness: 0.0
  }));
  palms.castShadow = true; palms.receiveShadow = true;
  palms.userData.shadowReach = 2;
  scene.add(palms);

  var sphereDay = null, sphereLit = null;
  if (sphereAt) {
    var sphereTex = texFromCanvas(makeSphereTex(), 1, 1, false);
    var sGeo = new THREE.SphereGeometry(sphereR, 48, 32);
    sphereDay = new THREE.Mesh(sGeo, new THREE.MeshStandardMaterial({ map: sphereTex, roughness: 0.4, metalness: 0.1 }));
    sphereLit = new THREE.Mesh(sGeo, new THREE.MeshBasicMaterial({ map: sphereTex }));
    sphereLit.material.color.setScalar(VEGAS_PHYSICAL.sphere);
    var sy = sphereR * 0.75 - 2;
    sphereDay.position.set(sphereAt[0], sy, sphereAt[1]);
    sphereLit.position.copy(sphereDay.position);
    sphereDay.castShadow = true;
    sphereLit.castShadow = true;
    sphereLit.visible = false;
    scene.add(sphereDay); scene.add(sphereLit);
  }

  /* The ground plane beyond the pavement (buildScenery makes it): city
     blocks by day, and under the physical sky at an hour with lit windows,
     the lamps of the streets as far as the haze lets them be seen. */
  var nightGround = null;
  function dressGround(mesh) {
    mesh.material.map = texFromCanvas(makeVegasGroundTex(false), 50, 50, false);
    mesh.material.color.setRGB(1, 1, 1);
    mesh.material.needsUpdate = true;
    /* The town at night is a second plane over the first, a child of it so
       that it goes wherever the game moves the ground (applyShadowMode
       lifts it), drawn unlit and pulled forward in depth so that it covers
       the plane under it. Setting an emissive map on the ground's own
       material was tried first: on the WebGL 2 fallback it glowed evenly
       at full strength, the map's black and all, so the far ground came out
       white. */
    nightGround = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({
      map: texFromCanvas(makeVegasGroundTex(true), 50, 50, false),
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
    }));
    nightGround.material.color.setScalar(VEGAS_PHYSICAL.ground);
    nightGround.visible = false;
    mesh.add(nightGround);
  }

  /* `row` is the hour's row from the sky while the sky is the physical one,
     and null under the dome; see Monaco's setHour, which this follows. */
  function setHour(row) {
    var on = !!row;
    if (nightGround) nightGround.visible = !!(on && row.windows);
    neonDay.visible = !on;
    neonLit.visible = on;
    signMat.color.setScalar(on ? VEGAS_PHYSICAL.signs : 1);
    if (sphereDay) { sphereDay.visible = !on; sphereLit.visible = on; }
    var lit = (on && row.windows) || 0, wc = VEGAS_PHYSICAL.windows;
    for (var m = 0; m < mats.length; m++) {
      var want = on ? windowLight : null;
      if (mats[m].emissiveMap !== want) { mats[m].emissiveMap = want; mats[m].needsUpdate = true; }
      mats[m].emissive.setRGB(wc[0] * lit, wc[1] * lit, wc[2] * lit);
    }
  }
  return { setHour: setHour, dressGround: dressGround, flatGround: true, towers: towers };
}

function pushCrossQuad(rb, x, y, z, w, h, rot) {
  var hw = w / 2;
  for (var q = 0; q < 2; q++) {
    var a = rot + q * Math.PI / 2;
    var dx = dcos(a) * hw, dz = dsin(a) * hw;
    var p0 = vec(x - dx, y, z - dz);
    var p1 = vec(x + dx, y, z + dz);
    var p2 = vec(x + dx, y + h, z + dz);
    var p3 = vec(x - dx, y + h, z - dz);
    var nrm = vec(-dz, 0, dx).normalize();
    /* V RUNS UP. p0/p1 are the base of the quad and p2/p3 the top, so the base
       takes v=0 and the top v=1. These were the other way round, which with
       Three's default flipY planted every tree canopy-first in the ground and
       left the trunk waving in the air. */
    rb.tri(p0, p1, p2, nrm, [0, 0], [1, 0], [1, 1], WHITE_C);
    rb.tri(p0, p2, p3, nrm, [0, 0], [1, 1], [0, 1], WHITE_C);
  }
}

/* Sky dome: warm haze at the horizon fading to a hard blue zenith, with the
   fog colour matched to the haze so geometry dissolves instead of popping. */
function buildSky(scene) {
  var geo = new THREE.SphereGeometry(2600, 16, 12);
  var pos = geo.attributes.position;
  var colors = new Float32Array(pos.count * 3);
  var zenith = new THREE.Color(0x2f6bd8);
  var mid = new THREE.Color(0x86b6ee);
  var horizon = new THREE.Color(SKY_HAZE);
  var c = new THREE.Color();
  for (var i = 0; i < pos.count; i++) {
    var t = clamp(pos.getY(i) / 2600, -1, 1);
    if (t > 0.28) c.copy(mid).lerp(zenith, smoothstep(0.28, 0.95, t));
    else c.copy(horizon).lerp(mid, smoothstep(-0.12, 0.28, t));
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  var mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false
  }));
  mesh.renderOrder = -1;
  scene.add(mesh);
  return mesh;
}

var SKY_HAZE = 0xe9c39a;
