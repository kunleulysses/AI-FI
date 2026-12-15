# AI-FI

AI-FI brings together experiments in model-assisted software, memory, and journaling. The local journal is a runnable example of how several services work together. You can register in a browser, upload a small set of entries, and ask a question whose answer you can check by hand.

## Try the journal

Use Node.js 22.13 or later and npm. The [journal setup guide](journal-workspace/README.md) includes the build commands, a two-entry sample, and instructions for starting the services on loopback. Upload the sample and ask **Which moods occurred?** Both entries are tagged with the mood `calm`, so the answer should include **calm (2)**.

The [gateway](api-gateway/src/index.ts) checks the user's session. A worker computes a summary and saves it under that account in SQLite. The browser receives the answer over an authenticated WebSocket. This example uses deterministic aggregation and runs without paid model access. The [local supervisor](journal-workspace/run.mjs) starts the services used in this path.

## Check the implementation

| Question | Where to look |
| --- | --- |
| Can a new user register, upload entries, and receive a streamed answer? | Run the [Chrome end-to-end test](run-cypress-e2e.sh) from the repository root. The [setup guide](journal-workspace/README.md) also covers a separate browser check for account and dataset recovery after a restart. |
| Does changing a queued object's priority preserve its identity and removal order? | The [queue walkthrough](ENGINEERING.md) shows how to run the [four regressions](test/queue/reprioritize.test.cjs) with only the pinned queue dependency. It also explains why a removed item must stay out of the rebuilt heap. |

## Research background

The [historical architecture notes](CONSCIOUSNESS_SYSTEM_DOCUMENTATION.md) describe provider-backed components and the project's original research goals. The [earlier project overview](https://github.com/kunleulysses/AI-FI/blob/92a9d7b4ce334c070d6d94b845016187238eef13/README.md) preserves the design history. Each runnable example above identifies its own inputs and expected behavior.
