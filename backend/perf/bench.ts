// Reproducible in-process benchmark: Fastify inject() against in-memory SQLite.
// Scenario: POST /api/booking/books then GET /api/booking/books.
// Dataset: synthetic books, deterministic titles. Warm-up and repetitions are explicit.
// Results are informational only: shared CI runners are noisy, so no threshold is enforced.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import Fastify from 'fastify';
import db from '../src/drivers/sqlite';
import { registerRoutes } from '../routes';

const WARMUP = Number(process.env.BENCH_WARMUP ?? 50);
const REPETITIONS = Number(process.env.BENCH_REPETITIONS ?? 500);

function percentile(sorted: number[], p: number): number {
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
}

async function measure(name: string, run: (i: number) => Promise<void>) {
  for (let i = 0; i < WARMUP; i++) await run(-1 - i);
  const samples: number[] = [];
  for (let i = 0; i < REPETITIONS; i++) {
    const start = process.hrtime.bigint();
    await run(i);
    samples.push(Number(process.hrtime.bigint() - start) / 1e6);
  }
  samples.sort((a, b) => a - b);
  return {
    name,
    repetitions: REPETITIONS,
    warmup: WARMUP,
    p50_ms: percentile(samples, 50),
    p95_ms: percentile(samples, 95),
    p99_ms: percentile(samples, 99),
    throughput_per_s: REPETITIONS / (samples.reduce((a, b) => a + b, 0) / 1000),
  };
}

async function main() {
  const app = Fastify();
  db.exec(fs.readFileSync(path.join(__dirname, '..', 'init.sql'), 'utf-8'));
  registerRoutes(app);
  await app.ready();

  const results = [
    await measure('create-book', async (i) => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/booking/books',
        payload: { title: `Synthetic Book ${i}`, author: 'Synthetic Author', genre: 'Test', publishedYear: 2020 },
      });
      if (res.statusCode >= 400) throw new Error(`create-book failed: ${res.statusCode}`);
    }),
    await measure('list-books', async () => {
      const res = await app.inject({ method: 'GET', url: '/api/booking/books' });
      if (res.statusCode >= 400) throw new Error(`list-books failed: ${res.statusCode}`);
    }),
  ];

  const report = {
    environment: { node: process.version, platform: process.platform, cpus: os.cpus().length, cpuModel: os.cpus()[0]?.model },
    note: 'Informational only; shared runners are noisy and no threshold is enforced.',
    results,
  };
  fs.mkdirSync('perf-results', { recursive: true });
  fs.writeFileSync('perf-results/report.json', JSON.stringify(report, null, 2));
  const md = ['| scenario | p50 ms | p95 ms | p99 ms | ops/s |', '|---|---|---|---|---|',
    ...results.map((r) => `| ${r.name} | ${r.p50_ms.toFixed(3)} | ${r.p95_ms.toFixed(3)} | ${r.p99_ms.toFixed(3)} | ${r.throughput_per_s.toFixed(0)} |`)].join('\n');
  fs.writeFileSync('perf-results/report.md', md + '\n');
  console.log(md);
}

main().catch((e) => { console.error(e); process.exit(1); });
