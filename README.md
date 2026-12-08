[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/hiepbui91/solana-research-formula/rank.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/hiepbui91/solana-research-formula/reward.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

# The Daily Solana Research Formula

A practical AI workflow formula for automating daily Solana market research and alerting, built for the [make.fun bounty](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

The formula runs every day at 06:00 UTC: ingest price feeds (CoinGecko, Birdeye), on-chain activity (Helius RPC), sentiment (Santiment, X) and perps funding (Jupiter); score signals against real thresholds; raise alerts to Telegram and Discord with dedupe and cooldowns; and review hit rate daily with weekly threshold retunes.

## Entry

`main.ts` writes the formula to `/output/entry.txt` (577 characters, plain text):

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

## License

MIT — see [LICENSE](LICENSE).
