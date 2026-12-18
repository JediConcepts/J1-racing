# Monaco: real world scenery (design)

## Intent
Jamie wants Monaco to look like the driver's eye onboard (F1, Gasly, 2018): boxed in by the city, then recognisable landmarks. Approved order: stage 1 (the feel along the whole lap), then stage 2 (landmarks in lap order). Each stage goes to the test site for Jamie to drive before live.

## What it looks like today (renders 18 Dec, game camera)
Open and sparse: grey grid towers 15 to 35 m back, bare pavement, nothing above the barrier, a few round trees, a long blank tan wall after the tunnel exit, no grandstands, no palms.

## Stage 1: the feel
1. Catch fences on the barriers: wire mesh about 3.5 m high with posts every 4 m, both sides, not in the tunnel. One merged mesh, alpha tested.
2. Street frontage: a near continuous wall of Belle Epoque and modern apartment fronts (cream, ochre, salmon, white; shutters, balcony lines, a cornice) right behind the pavement where there is land, no water and no other road. Height 12 to 30 m, varied per block. Replaces the generic towers near the road; the existing towers stay further back as the second row.
3. Hillside behind: blocks stepping up away from the sea, and a rocky ridge (Tete de Chien) far behind the town, so the skyline climbs as in the video.
4. Palms instead of round trees along the harbour and the boulevards.
5. Grandstands along the harbour front (pit straight, swimming pool, Tabac), temporary steel stands with a crowd.

## Stage 2: landmarks (lap order)
Ste Devote chapel; Beau Rivage climb; Hotel de Paris and Cafe de Paris round Casino Square (casino itself improved); Mirabeau; Grand Hotel hairpin; Portier; the tunnel exit (replace the blank wall); Tabac; swimming pool complex; Rascasse; pit buildings; the Palace on the Rock across the harbour.

## Constraints
- Monaco only (monaco-gp-v2). Other circuits' scenery and every race unchanged (sim-parity, track-bake).
- Scenery code in 20-track.js uses dsin, dcos, datan2 and seeded mulberry32, never Math.sin, Math.cos, Math.random.
- Page under 2,500,000 bytes (1.90 MB now). Geometry drawn in code, textures on canvas; no image files.
- Draw calls: merge each kind into one or a few meshes. Phones must hold their frame rate.
- No real sponsor or brand names. Landmark names are places, not brands.
- Nothing inside the barrier line; nothing in the water except boats.

## Approaches considered
- Many individual building meshes: simplest, but hundreds of draw calls. Rejected.
- Merged strips built along the track edge (as the tunnel and barriers are): few draw calls, follows the road exactly. Chosen.
- Image textures from photographs: closest look but heavy, licensing questions, and against the canvas texture pattern. Rejected.

## Checks
Fast tests (sim-parity, physics, tiers, track-bake, fpmath), build size, renders round the lap at game camera height compared with the baseline, then push to test for Jamie.
