/**
 * backend/tests/runner.js
 * 
 * Lightweight, rock-solid test harness using Node.js built-ins.
 * Runs all backend unit and integration test suites, asserts conditions with
 * node:assert/strict, and prints clean, readable test results with exit codes.
 */

const fs = require('node:fs');
const path = require('node:path');

const suites = [];
let currentSuite = null;
let totalPassed = 0;
let totalFailed = 0;

function describe(name, fn) {
  const suite = { name, tests: [], beforeAll: [], afterAll: [] };
  suites.push(suite);
  currentSuite = suite;
  fn();
  currentSuite = null;
}

function it(name, fn) {
  if (currentSuite) {
    currentSuite.tests.push({ name, fn });
  }
}

function before(fn) {
  if (currentSuite) currentSuite.beforeAll.push(fn);
}

function after(fn) {
  if (currentSuite) currentSuite.afterAll.push(fn);
}

global.describe = describe;
global.it = it;
global.before = before;
global.after = after;

async function run() {
  console.log('====================================================');
  console.log('             BACKEND TEST SUITE EXECUTION           ');
  console.log('====================================================');

  const testsDir = __dirname;
  const testFiles = fs.readdirSync(testsDir)
    .filter((f) => f.endsWith('.test.js'))
    .sort();

  for (const file of testFiles) {
    console.log(`Loading: ${file}`);
    try {
      require(path.join(testsDir, file));
    } catch (e) {
      console.error(`Failed loading ${file}:`, e);
    }
  }

  for (const suite of suites) {
    console.log(`\n▶ Suite: ${suite.name}`);

    for (const hook of suite.beforeAll) {
      console.log('Running before hook...');
      await hook();
      console.log('Before hook completed.');
    }

    for (const test of suite.tests) {
      console.log(`Running test: ${test.name}`);
      try {
        await test.fn();
        console.log(`  ✔ [PASS] ${test.name}`);
        totalPassed++;
      } catch (err) {
        console.error(`  ✖ [FAIL] ${test.name}`);
        console.error(`     Error: ${err.message}`);
        totalFailed++;
      }
    }

    for (const hook of suite.afterAll) {
      console.log('Running after hook...');
      try {
        await hook();
        console.log('After hook completed.');
      } catch (err) {
        console.error(`  [WARN] Error in after hook: ${err.message}`);
      }
    }
  }

  console.log('\n----------------------------------------------------');
  console.log(`SUMMARY: ${totalPassed} passed, ${totalFailed} failed, ${totalPassed + totalFailed} total.`);
  console.log('====================================================\n');

  process.exit(totalFailed > 0 ? 1 : 0);
}

run();
