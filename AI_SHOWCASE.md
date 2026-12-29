# Two players, one Poppy
*LAST FLEX · Cloud9 × JetBrains · Best AI-Powered Workflow Story*

In Game 3, lock Vi, then ban Gnar and Rell. Ask whether Top has a champion. Yes. Does Support have one? Yes. Can we field five players? No. Both players need Poppy.

That contradiction gave me a test for my AI-assisted build. I wanted the coach to see **which two players were competing for the same pick**, then rewind the decision that put them there.

## Where AI helped

I used ChatGPT and OpenAI Codex to work through the draft logic, implement the interactive replay and write tests. The useful shift was turning a conversation about one bad draft into a question I could check across every scripted reply. Instead of taking an AI explanation of a pick on trust, I could ask for the actual five-player assignments and compare them.

The [JavaScript solver](draft.mjs) produces the lineups shown to the coach. A separate [Python verifier](oracle.py) starts from the player pools, takes their Cartesian product and discards teams with duplicate champions or missing locks. It compares the full set of assignments with the JavaScript output. Two implementations can agree on a count while disagreeing on who plays what.

## Where PyCharm helped

I used JetBrains PyCharm Community 2025.2.6.5 from the command line. Its formatter applied [one project style](style.xml) to the verifier, the [browser regression script](browser_test.py) and the [offline builder](build.py). That gave me a repeatable review step across the three Python files while iterating with AI.

The [inspection log](JETBRAINS.txt) also shows a limit. The project scan flagged a README table and spelling issues, including champion names. A Python SDK helper hit dependency errors. I replaced the table and relied on executable checks for the draft logic. The inspection covered an intermediate build.

## What changed for the coach

Across **2,580 synthetic branches**, the two implementations agreed. **180** branches had no legal lineup. In **36** of those, every role still had a choice. A green check beside each player would have hidden exactly the failure I wanted to teach.

[Replay Game 3](README.md#reproduce-the-decision) and rewind to lock Gnar. Red can no longer ban him, so the replay explicitly changes that ban to Vi. Three lineups survive. Open the reply map and two of the thirty replies still break the team. The coach can click either one and challenge the recommendation.

AI helped build the drill. The delivered HTML runs offline and uses deterministic checks. These figures measure feasibility within a fictional draft, not match outcomes.

[Reproduce the checks](README.md#reproduce-the-checks)
