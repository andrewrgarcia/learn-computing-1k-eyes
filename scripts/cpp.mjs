// Compile and run a C++ problem's tests.
// Usage: pnpm cpp 01                     newest pass of cpp problem 01 (or its starter if no pass yet)
//        pnpm cpp attempts/cpp-01-linked-list/pass-1_2026-12-07_learn
// Compiler: $CXX if set, else clang++ (g++ if clang++ is missing). AddressSanitizer + UBSan are on (off on Windows),
// so leaks, use-after-free and out-of-bounds writes fail the run.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const arg = process.argv[2];
if (!arg) { console.error('Usage: pnpm cpp <01 | path/to/pass>'); process.exit(1); }

let dir = arg;
if (/^\d+$/.test(arg)) {
  const name = fs.readdirSync('cpp').find(d => d.startsWith(arg + '-'));
  if (!name) { console.error(`No problem ${arg} in cpp/`); process.exit(1); }
  const base = path.join('attempts', 'cpp-' + name);
  const passes = fs.existsSync(base)
    ? fs.readdirSync(base).filter(d => d.startsWith('pass-'))
        .sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5)))
    : [];
  dir = passes.length ? path.join(base, passes.at(-1)) : path.join('cpp', name);
}
const test = path.join(dir, 'test.cpp');
if (!fs.existsSync(test)) { console.error(`No test.cpp in ${dir}`); process.exit(1); }

const exe = path.join(os.tmpdir(), 'cs-practice-cpp' + (process.platform === 'win32' ? '.exe' : ''));
const base = ['-std=c++20', '-Wall', '-Wextra', '-g', '-I', 'cpp'];
const san = process.platform === 'win32' ? [] : ['-fsanitize=address,undefined', '-fno-omit-frame-pointer'];

function compile(cxx, flags) {
  return spawnSync(cxx, [...flags, test, '-o', exe], { encoding: 'utf8' });
}

console.log(`Testing ${dir.split(path.sep).join('/')}\n`);
let cxx = process.env.CXX || 'clang++';
let build = compile(cxx, [...base, ...san]);
if (build.error && !process.env.CXX) { cxx = 'g++'; build = compile(cxx, [...base, ...san]); }
if (build.error) { console.error(`Could not run ${cxx}: ${build.error.message}. Set CXX to your compiler.`); process.exit(1); }
if (build.status !== 0 && san.length && /asan|ubsan|sanitizer|clang_rt/i.test(build.stderr)) {
  console.log(`(${cxx} has no sanitizer runtime here: leaks and bad memory use will NOT be caught.` +
              ` Fix: install libclang-rt-dev, or run with CXX=g++)\n`);
  build = compile(cxx, base);
}
process.stderr.write(build.stderr);
if (build.status !== 0) { console.error('\nDid not compile (errors above).'); process.exit(1); }
const run = spawnSync(exe, [], { stdio: 'inherit' });
process.exit(run.status ?? 1);
