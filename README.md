# Playwright Demo — saucedemo.com

E2E tests with Parallelism + Sharding + GitHub Actions CI.

---

## Quick Start

```bash
npm install
npx playwright install chromium
npx playwright test
```

---

## Run Commands

| Command | What it does |
|---|---|
| `npm test` | Run all tests (auto parallel) |
| `npm run test:parallel` | Run with 4 workers forced |
| `npm run test:headed` | Watch tests run in browser |
| `npm run test:debug` | Step through tests |
| `npm run test:shard1` | Run shard 1 of 4 |
| `npm run test:shard2` | Run shard 2 of 4 |
| `npm run test:shard3` | Run shard 3 of 4 |
| `npm run test:shard4` | Run shard 4 of 4 |
| `npm run test:merge-reports` | Merge shard reports → HTML |
| `npm run report` | Open HTML report |

---

## Test Sharding Locally (simulate CI)

Run all 4 shards one by one, then merge:

```bash
npx playwright test --shard=1/4
npx playwright test --shard=2/4
npx playwright test --shard=3/4
npx playwright test --shard=4/4
npx playwright merge-reports --reporter html ./blob-reports
npx playwright show-report
```
