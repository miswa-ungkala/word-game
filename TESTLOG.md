# TESTLOG — Rantai Kata (word game)

Bounty: “Build a Word Game People Want to Play”, slug
`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`, $100.
Tested 7 Dec 2026, ~00:16–00:29 WIB. No submit / repo / wallet touched.

## 1. Logic tests (Node 22, `/tmp/test-word-game.mjs`)

- Dictionary: 156 words; every letter A–Z has ≥ 2 words; no word ends in
  Q or X; no duplicates; all words 3–7 letters. PASS.
- Rejections: too-short / wrong-letter / not-a-word / used all return the
  right reason; `KUCING` accepted; score(6 letters, combo 3) = 75. PASS.
- 200 simulated games × up to 30 turns, greedy play with the target word:
  every game reached the 30-turn cap, every rack solvable, no dead end on
  any letter. Chain length min 30 / max 30 / avg 30.0. PASS.
  (First run: 1 failure — a bug in the *test script* itself,
  `new Set('KUCING')` builds a set of letters; fixed to `new Set(['KUCING'])`,
  re-ran clean.)

## 2. Full interactive play test (real headless Chrome via CDP, `/tmp/cdp-play.cjs`)

Game opened from `file://` (see §4 for why), `?time=12&seed=7`.
The driver clicked real tiles/buttons and read the real DOM.

- Start screen shows first; MULAI opens the play screen; rack has 9 tiles. PASS.
- Turn 1: found `API` for letter A, spelled it by clicking tiles —
  score 0 → 35, feedback “Benar! API = fire • +35 poin (+4 dtk, kombo ×1)”,
  chain trail shows API. PASS.
- Turn 2: `INTAN` for letter I — score 35 → 95, “+60 poin (kombo ×2)”. PASS.
- Wrong word on purpose (`NRT`): score unchanged (95), combo reset to ×0,
  feedback “Bukan kata dalam kamus. Coba kata lain! (−3 dtk, kombo putus)”. PASS.
- Hint button: feedback “Petunjuk dipakai (−2 dtk).” PASS.
- Clock ran out → end screen appeared; end score 95 = play score;
  “2 kata dirantai”, chain list shows API → INTAN. PASS.
- **Bug found by this test, fixed**: submitting a word built by clicking
  tiles was rejected as “Huruf itu tidak ada di ubin” — `canSpell` checked
  only *unused* tiles, but the word’s own tiles were already marked used.
  Fix in `game/src/main.js`: the rack check now frees the current word’s
  tiles first. Re-ran the whole play test: ALL PLAY TESTS PASS (21/21).

## 3. Screenshots (real renders, headless Chrome 158 via CDP)

- `?shot=start|play|end&seed=1`, 1280×720, `window.__shotReady` awaited.
- `1-start.png` 80.096 B, `2-play.png` 73.125 B, `3-end.png` 49.472 B —
  all ≤ 256 KiB, long side 1280, short side 720. Viewed each: start screen
  shows all 3 rules + controls + best score; play shows HUD (210 pts,
  58 s, kombo ×3), chain KUCING → GELAS → SUNGAI, letter I, rack with
  IKA mid-spell, feedback line; end shows 480 pts, ★ REKOR BARU ★,
  6 words chained. All readable at a glance.
- Re-took all three after the §2 fix: byte-identical (same md5), so the
  fix changed no pixels.

## 4. Environment notes (Chrome on this VM)

- `/opt/meta-chromium/chrome` refuses to start without a WebGL domain
  policy: needs `--hatch-webgl-allowed-domains-file` + `--sha256`.
  Working policy file used: first line `hatch-webgl-allowed-domains-v1`,
  then `example.com` (`localhost` is rejected as non-registrable).
  Saved at `/tmp/webgl-policy.txt` (test-only, not part of the entry).
- Chrome blocks `http://localhost:8080` navigation from CDP
  (`ERR_BLOCKED_BY_LOCAL_NETWORK_ACCESS_CHECKS`); all
  `--disable-features=LocalNetworkAccessChecks`-style flags tried did not
  help. Workaround for testing only: load the game from
  `file:///…/game/index.html` with `--allow-file-access-from-files`
  (ES modules load fine that way). The entry itself is unchanged and is
  still served over HTTP by `serve.ts` for real players — `curl` confirmed
  `http://localhost:8080/index.html` returns 200 and the page loads.
- No network references in `game/`: grep for `http://`, `https://` finds none.

## 5. Hand-in check (`main.ts` → dossier)

- `MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts` → exit 0; same for `/tmp/out2`.
- `dossier.json` byte-identical across both runs:
  sha256 `47c6355067bfe43fbee9b5601485f8b9cebb08c1abb81b0f12382dec4dff7e72`
  (312.406 bytes, under the 1,5 MiB cap).
- Dossier: 3 images (`1-start.png`, `2-play.png`, `3-end.png`, cover = first),
  9 source files, 39.702 bytes. `game/` has 10 files/dirs, all plain files.
- Only warnings are Node’s proxy-env and module-type notes; exit code 0.

## 6. Not yet done (Bos’s part — deliberately not done here)

- No GitHub repo created, no submit, no wallet/keypair used.
- Transcript bundle is Bos’s step (deliverable `bundle` required; no
  `recording_ids` needed for this bounty — requirements checked, prerequisites: null).
