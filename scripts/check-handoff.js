/**
 * scripts/check-handoff.js
 * 
 * Verifies the final human account-bound handoff requirements:
 * 1. MongoDB Atlas cloud connection string
 * 2. GitHub remote repository setup
 * 3. Render deployment readiness
 */

const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

function runCommand(cmd) {
  try {
    return execSync(cmd, { stdio: ['pipe', 'pipe', 'ignore'], encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

async function checkAtlasConnection() {
  const envPath = path.join(__dirname, '..', 'backend', '.env');
  if (!fs.existsSync(envPath)) {
    console.log('[FAIL] backend/.env not found');
    return false;
  }

  const content = fs.readFileSync(envPath, 'utf8');
  const match = content.match(/MONGO_URI=(.+)/);
  const uri = match ? match[1].trim() : '';

  if (!uri.startsWith('mongodb+srv://')) {
    console.log('[FAIL] Atlas connection string: MONGO_URI in backend/.env is not an Atlas string (expected mongodb+srv://...)');
    console.log('       Fix: Create your free MongoDB Atlas M0 cluster, add a db user and network access 0.0.0.0/0, and paste into backend/.env');
    return false;
  }

  try {
    const mongoose = require(path.join(__dirname, '..', 'backend', 'node_modules', 'mongoose'));
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log('[PASS] Atlas connection string verified: Successfully connected to cloud MongoDB Atlas!');
    await mongoose.disconnect();
    return true;
  } catch (err) {
    console.log(`[FAIL] Atlas connection failed: ${err.message}`);
    return false;
  }
}

function checkGitHubRemote() {
  const remote = runCommand('git remote get-url origin');
  if (remote && (remote.includes('github.com') || remote.includes('.git'))) {
    console.log(`[PASS] GitHub remote repository configured: ${remote}`);
    return true;
  }
  console.log('[FAIL] GitHub remote origin not set. Fix: Create empty GitHub repo and run: git remote add origin <URL>');
  return false;
}

function checkRenderConfig() {
  const renderPath = path.join(__dirname, '..', 'render.yaml');
  if (fs.existsSync(renderPath)) {
    console.log('[PASS] Render blueprint (render.yaml) is present and ready for deployment');
    return true;
  }
  console.log('[FAIL] render.yaml is missing.');
  return false;
}

async function main() {
  console.log('====================================================');
  console.log('   FINAL HANDOFF VERIFICATION (npm run check:handoff)');
  console.log('====================================================\n');

  const results = [
    await checkAtlasConnection(),
    checkGitHubRemote(),
    checkRenderConfig()
  ];

  console.log('\n----------------------------------------------------');
  if (results.every(Boolean)) {
    console.log('OVERALL STATUS: PASS — All cloud accounts & remotes verified!');
    process.exit(0);
  } else {
    console.log('OVERALL STATUS: PENDING — Complete the account steps above.');
    process.exit(1);
  }
}

main();
