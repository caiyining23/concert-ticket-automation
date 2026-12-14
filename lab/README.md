# Local inventory lab

Run from the repository root with `python3 -m http.server 8000 --bind 127.0.0.1`, then open http://127.0.0.1:8000/lab/. Select an available seat, simulate inventory changes, and confirm a mock reservation. No real booking or payment is performed.

The session module models explicit ready, selected and confirmed states, including invalidation when inventory changes. The normalization function defines a common inventory contract for future adapters; live platform adapters are not implemented here.

Run `npm test` for the existing extension tests and the new lab unit tests. OCR and measured performance benchmarks are separate follow-up work.
