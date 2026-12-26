# LAST FLEX · Final design v1.0

[Cloud9 x JetBrains: Sky’s The Limit Hackathon 2026](https://cloud9.devpost.com/details/submission-specifics) · [한국어](DESIGN.ko.md)

> Which legal opponent move would erase our last viable lineup?

## Design inputs

Lab 13 resource conflicts, Lab 14–15 forecasting and confidence checks, ML tendency ranking and QE boundary cases. These are design references. The public deliverable must run independently of private services and unpublished code.

## New capability and processing sequence

Build a player-role-to-champion graph from sourced pools. Apply series exclusions separately from current-game bans. Enumerate legal actions in turn order and solve for unique assignments across five positions. Compute the smallest legal ban sequence that breaks feasibility and rank alternative picks by surviving assignments.

## Decision rules and failure handling

Never count a flex champion twice. Keep predictions separate from legal feasibility. If the sample is thin, show possible replies without probabilities. Exclude future games from the input.

## Interactive proof

In a reduced example top can play X or Y, support Y or Z. With Z unavailable, banning X leaves Y for both. Rewind to secure X first. Show a full legal series position in the final demo.

## Evaluation plan

Compare per-role counts with a brute-force assignment oracle on small pools. Measure false feasibility, surviving lineups and response latency. Avoid unsupported win-rate claims.

Freeze inputs and versions before comparing. Preserve the changed condition, expected decision, observed result, supporting evidence and unresolved cases for each run. Keep unseen counterexamples separate. Investigate every new critical failure before release.

## Delivery checklist

League of Legends draft preparation. Record actual JetBrains development work and data rights. Prepare an open-source build, English methodology and a public YouTube demo under three minutes.

## Scope

This design baseline contains no implementation, live credentials, third-party datasets or benchmark results. Verify current event rules and asset permissions before release.
