# LAST FLEX · SOVIA Draft Lab

**Top has a pick. Support has a pick. It’s the same pick.**

An offline coaching drill for [Cloud9 × JetBrains — Sky’s The Limit](https://cloud9.devpost.com/details/submission-specifics), Category 2. Built for pre-match review using a fictional best-of-five. No login, game client, telemetry or external calls.

**[Download the single-file build](https://github.com/hibi89/Cloud9-x-JetBrains-Skys-The-Limit-Hackathon-2026/raw/refs/heads/main/LAST-FLEX.html)** and open it in Chrome. Alternatively clone the repo and open LAST-FLEX.html. The source version runs with `python -m http.server 8080 --bind 127.0.0.1` at http://127.0.0.1:8080/. Keep local notes separate from public files. Refresh clears edits.

## Reproduce the decision

1. In Game 3, Braum has already been played. Lock Vi as Blue's third pick. Click B3 locked, Red ban 4 (Gnar), then Red ban 5 (Rell). The available lineups fall from 3 to 1 to 0. Both roles need Poppy.
2. Select **Rewind & lock Gnar**. Red cannot ban a secured champion. The drill explicitly swaps that ban to Vi and keeps Rell banned. Three lineups survive this changed reply. Use Next lineup to review the individual assignments.
3. Check **Pick exposure**. Vi fails against 6 of 30 ordered replies. Gnar fails against 2 of 30. Click an orange cell in the reply map to expose the remaining weakness. The denominators match, but the target sets change with each pick.
4. Reset, turn Fearless off and check the original pair again. Braum returns. Try Game 5 with Fearless on. Every supported B3 now has a single-ban failure. Edit pools to test a deeper bench.

## What the solver proves

The script fixes the six opening bans, B1/B2, all red picks and both late blue bans. Those reservations constrain the drill. They are **assumptions**, not information about a real opponent. Only prior games remove champions under [Fearless](https://lolesports.com/en-PH/news/fearless-draft-takes-over-2025). Earlier bans do not carry over. The [turn order](https://www.cambridgemaths.org/blogs/game-on-maths-and-data-league-of-legends/) includes the intervening blue ban.

[draft.mjs](draft.mjs) enumerates distinct five-role assignments with every secured pick present. It keeps B3 options that can field a starting five and tests every ordered pair among remaining active targets. For failure it searches role subsets for fewer distinct choices than positions, and otherwise reports lock incompatibility. Minimum bans means the shortest failing prefix in this two-ban window. The comparison does not optimize red picks, evaluate off-pool bans, validate a live patch or estimate win probability.

The notebook accepts one to six unique labels per role, three to fourteen active targets, ten prior picks per game and up to 100 manually entered historical triples. Observations break ties only. The coach is responsible for entering earlier scrims from comparable positions. Game and mode changes clear notes. No fitted model.

## Technology and evidence

| Contribution | Use and limit |
|---|---|
| SOVIA Lab 13 | Reimplemented the shared-resource constraint as unique champion assignment. No SOVIA runtime or private service. |
| SOVIA Labs 14–15 | Inspired the separation of observation from certainty. Exposure is exhaustive within the script. No forecasting engine. |
| QE | Boundary-case design informed [tests](test.mjs). The tests run independently without a QE service. |
| JetBrains PyCharm Community 2025.2.6.5 | Used the IDE command-line formatter with [project style](style.xml) on the independent Python verifier, browser checks and offline builder. [Sanitized output](JETBRAINS.txt). |
| Browser JavaScript and SVG | Local search, clickable reply matrix, draft timeline and counterfactual replay in [app.mjs](app.mjs). Original artwork and system fonts. |

### Reproduce the checks

From the project directory, use Node 24 and Python 3.11. Run without Python optimization so assertions execute.

```sh
python build.py
node test.mjs checks.json
python oracle.py checks.json
# Optional browser regression requires Python Playwright and installed Chrome
python browser_test.py
```

The Node suite covers all 512 three-role graphs. Checking each role separately misses 96 impossible graphs. The Python verifier independently enumerates five-role products across five games and both modes, checks coverage and compares every assignment. **2,580 scripted branches matched, 180 failed to field five, and 36 of those had nonempty pools in every role.** Branches repeat across settings. These are synthetic tests, not a sample of matches. Browser checks cover 320, 390, 768 and 1440 CSS pixels, including invalid input and recovery. Desktop emulation does not establish physical-device support.

### Scope and rights

All pool choices, match histories and teaching scenarios are authored fixtures. Champion names are textual identifiers. No GRID records, portraits, match footage or Riot API data are bundled. MIT covers original code only. This is a hackathon test build. Riot portal registration and review have not been verified. See [developer policies](https://developer.riotgames.com/policies/general). No affiliation with Cloud9 or JetBrains.

LAST FLEX isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.

[Original design](DESIGN.md) · [한국어 설계](DESIGN.ko.md) · [Entry draft](ENTRY.md)
