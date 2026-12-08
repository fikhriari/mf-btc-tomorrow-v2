# BTC Tomorrow — v2 call (make.fun bounty)

A tiny program that writes tomorrow's BTC call: direction, one 24-hour catalyst, one exact invalidation level.

Entry: BTC fades to $45,500 into the 19:00 UTC FOMC decision: the 19% rebound was $115 million of short liquidations, not spot demand, so a 25bp hike with a hawkish 2027 dot plot finds no bid. Dead on a 1h close above $48,766.

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/fikhriari/mf-btc-tomorrow-v2/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/fikhriari/mf-btc-tomorrow-v2/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

## Proxy test

No pairwise win is claimed from the house judge (all routes to z-ai/glm-5.3-flash were down on 8 Dec), so the call was tested against v1 with the judge brief quoted verbatim from RULES.txt, both orders, margin scoring 0.5 + margin/10: deepseek-v4.1-flash:free 87.5% to v2 (control v1-vs-v1 exactly 50.0%), agnes-2.5-flash 75.0% (control 50.0%); laguna-xs-2.1 and agnes-3.0-flash failed their controls and were dropped.

## Build and run

```bash
node main.ts            # or npx tsx main.ts; writes $MAKEFUN_OUTPUT_DIR/entry.txt
```

The program is deterministic: same text every run, no network, no clock.

## What the research said (8 Dec 2026)

Live tape: BTC $47,427, 24h -0.6%, range $46,550-$48,058, after a -25% three-day crash from $58,935 to $40,833 (3-5 Dec) and a 19% bounce to $48,766 on 7 Dec. Fear & Greed printed 7, below the FTX low. The bounce was a liquidation event, not demand: $115 million of shorts were wiped out on 6 Dec, and spot buyers "need to lead for it to last" (Crypto Briefing). Credit is still unwinding: CoinDesk reported on 8 Dec that four firms sold or handed over 1,100 BTC to repay loans, and spot ETFs lost $1.8-2.16 billion in the week.

The only catalyst inside the next 24 hours is the FOMC decision on 9 Dec at 19:00 UTC. The 25bp hike is ~95% priced (CNBC, Reuters, USA Today), so the decision itself is not the event; the 2027 dot plot is (CoinDesk: "the hike is priced, projections for 2027 are the real test"). A higher dots path with no spot bid left under a squeeze-only bounce is the mechanism for the fade back to $45,500, the level where the largest crash candle (126k BTC) closed on 4 Dec. Invalidation above $48,766: a 1h close there breaks the 7 Dec high and refutes the thesis, so the call is dead and stated as such.

## License

MIT, see LICENSE.
