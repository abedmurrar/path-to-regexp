'use strict'

// The fork against path-to-regexp 8.4.2 on 8.4.2's own benchmark cases
// (src/index.bench.ts): operations per second for each, and the ratio. Run
// with `npm run bench`. CI writes the table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('path-to-regexp-8.4.2')

const PATHS = [
  '/api',
  '/user/:id',
  '/user/:id{/:extra}',
  '/files/*path',
  '/:param1-:param2',
  '/quoted-:"param1"',
  '/complex/:param1-:param2/*path',
  '/name{/:attr1}{-:attr2}{-:attr3}'
]

const INPUTS = [
  '/xyz',
  '/user',
  '/user/123',
  '/' + 'a'.repeat(32_000),
  '/-' + '-a'.repeat(8_000) + '/-',
  '/||||\x00|' + '||'.repeat(27387) + '|\x00'.repeat(27387) + '/||/'
]

const MATCHERS = {
  'static path': '/user',
  'simple path': '/user/:id',
  'multi segment': '/:x/:y',
  'multi pattern': '/:x-:y',
  'tricky pattern': '/:foo|:bar|',
  asterisk: '/*foo'
}

const DATA = { id: '123', param1: 'param1', param2: 'param2', path: ['path', 'to', 'file'] }

// name: (module) => a function to time, built once per module
const cases = {
  'parse paths': (m) => () => {
    for (const path of PATHS) m.parse(path)
  },
  'build regexps': (m) => () => {
    for (const path of PATHS) m.pathToRegexp(path)
  },
  ...Object.fromEntries(
    Object.entries(MATCHERS).map(([name, path]) => [
      'match, ' + name,
      (m) => {
        const fn = m.match(path)
        return () => {
          for (const input of INPUTS) fn(input)
        }
      }
    ])
  ),
  'compile paths': (m) => {
    const fns = PATHS.map((path) => m.compile(path))
    return () => {
      for (const fn of fns) fn(DATA)
    }
  }
}

async function main() {
  for (const path of PATHS) {
    if (JSON.stringify(fork.parse(path)) !== JSON.stringify(reference.parse(path))) {
      throw new Error('different results for parse ' + path)
    }
  }

  const rows = []
  for (const [name, make] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('8.4.2', make(reference))
    bench.add('fork', make(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| case | 8.4.2 (ops/s) | fork (ops/s) | fork / 8.4.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
