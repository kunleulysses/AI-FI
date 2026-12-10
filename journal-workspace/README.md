# Local journal workspace

Create an account, upload journal entries, and ask about word counts, moods, or tags. The service computes the answer from your saved entries and streams it to the browser. This is deterministic local analysis. It runs without a model provider, API credits, or historical production credentials.

From the repository root, use Node 22.13 or later and npm.

```sh
npm --prefix api-gateway ci
npm --prefix api-gateway run build
npm --prefix journal-workspace ci
npm --prefix journal-workspace run build
npm --prefix journal-workspace start
```

Open **http://127.0.0.1:4000** after the runner prints “Journal ready”. Create an account, save the following JSON to a file, and upload it. Once your dataset says **completed**, choose **Chat** and ask “Which moods occurred?” The result will include “calm (2)”.

```json
{
  "name": "Walks",
  "type": "journal_entries",
  "data": {
    "entries": [
      { "content": "Morning walk", "mood": "calm", "tags": ["outside"] },
      { "content": "Walked home", "mood": "calm", "tags": ["outside"] }
    ]
  }
}
```

The browser reaches every service through the API gateway. The existing standalone auth service hashes passwords with Argon2 and issues an RS256 session in an HttpOnly cookie. The gateway checks the token against the issuer’s published public key. The dataset worker computes and stores a SQLite summary under the uploader’s account. The chat orchestrator verifies the session, opens the existing StreamConsciousness gRPC contract, and forwards the result to the browser over the same authenticated WebSocket. The RPC implementation in this local workspace reads the selected dataset and reports counts. The local runner leaves the separate loop-control endpoints disabled.

Every service binds to loopback. `JOURNAL_PORT` selects the first of six consecutive ports. `AIFI_STATE_DIR` selects the storage directory, which defaults to `~/.local/share/aifi-journal`. It contains account password hashes and journal summaries. The worker drops the original entry text from its application table after processing. SQLite journals, backups, and filesystem snapshots may retain prior content. Restarting the supervisor rotates its temporary keys and requires signing in again. Accounts and summaries persist. Use an empty temporary state directory for disposable runs.

## Local checks

```sh
npm --prefix journal-workspace test
node --test test/cypress/dataset-processing.test.cjs
(cd journal-workspace && npx playwright install chromium)
npm --prefix journal-workspace run test:browser
```

If Chrome is installed, set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` instead of installing a browser. The browser test starts an isolated service group on ports 16431–16436, which can be moved with `JOURNAL_TEST_PORT`. It checks the actual socket frames, an invalid dataset response, sign-out, and account and dataset recovery after restarting all services.

Run `bash run-cypress-e2e.sh` from the repository root for the original Cypress journal workflow with JUnit output. That runner installs each package from its lockfile, uses a temporary account database and runs the pinned Cypress release in Chrome. The first run downloads the Cypress binary. Set `CYPRESS_BROWSER=electron` to use its bundled browser.

If the Cypress runner fails, it writes a JSON report under `artifacts/cypress/diagnostics/` before removing its temporary state. The report records the failed stage, exit status and time, plus up to 20 classified server-side registration errors.
