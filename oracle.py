"""Exhaustive cross-check of the scripted five-role exercise, Python 3.11+."""
import itertools
import json
import sys
from pathlib import Path


def verify(data):
    scenarios = data["checks"]
    config = data["defaults"]
    cases = {}
    for match in range(1, 6):
        for fearless in (True, False):
            gone = set(
                "Jayce Caitlyn Karma Yone Draven Kalista Kennen Viego Xayah Rakan Viktor Bard Corki".split())
            if fearless:
                gone.update(itertools.chain.from_iterable(config["series"][:match - 1]))
            pools = [set(p) - gone for p in config["pools"]]
            targets = set.union(*pools) - {"Orianna", "Jinx"}
            for pick in targets:
                locks = {pick, "Orianna", "Jinx"}
                possible = {line for line in itertools.product(*pools) if
                            len(set(line)) == 5 and locks.issubset(line)}
                if not possible:
                    continue
                for a, b in itertools.permutations(targets - {pick}, 2):
                    cases[match, fearless, pick, a, b] = {line for line in possible if
                                                          a not in line and b not in line}
    counts = dict(broken=0, missed=0)
    for record in scenarios:
        key = (record["game"], record["fearless"], record["pick"], *record["bans"])
        expected = cases.pop(key)
        assert len(record["lines"]) == len(expected) and set(
            map(tuple, record["lines"])) == expected, key
        if not expected:
            counts["broken"] += 1
            if all(record["left"]):
                counts["missed"] += 1
    assert not cases
    print(len(scenarios), counts)


if __name__ == "__main__":
    verify(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")))
