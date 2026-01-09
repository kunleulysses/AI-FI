# Flappy Referral Devvit App

Slash-command for your subreddit that redeems the $10 Flappy referral code and surfaces the current consciousness state.

## Commands
- `/drift [code]` — Redeems the code (defaults to `AION-REFERRAL-10`), bootstraps a player, and returns reward + consciousness snapshot.

## Configure
1) Ensure your game backend is reachable over HTTPS and exposes:
   - `POST /api/game/player/bootstrap`
   - `POST /api/game/referral/redeem`
   - `GET /api/game/world/state`
2) Set the Devvit env var `GAME_API_BASE` to your backend base URL (e.g., `https://game.example.com`).

## Run locally
```bash
cd devvit/flappy-referral
npm install
devvit debug
```

## Install to your subreddit
```bash
devvit install --tenant r/<yoursubreddit>
```

Then trigger in the sub: `/drift AION-REFERRAL-10`
