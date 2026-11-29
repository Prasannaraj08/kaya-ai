/**
 * scripts/check-setup.js
 * 
 * Verifies that the developer environment has all required prerequisites installed,
 * configured, and secure before any code runs. This prevents frustrating mid-build errors.
 */

const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

// Helper to run a shell command safely and return trimmed output or empty string on error
function runCommand(command) {
  try {
    return execSync(command, { stdio: ['pipe', 'pipe', 'ignore'], encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

// Check 1: Verify Node.js version is an active LTS release (v20 or higher)
function checkNodeVersion() {
  const currentVersion = process.version;
  const majorVersion = parseInt(currentVersion.replace('v', '').split('.')[0], 10);
  
  if (majorVersion >= 20) {
    console.log(`[PASS] Node.js version: ${currentVersion} (meets LTS requirement >= v20)`);
    return true;
  }
  console.log(`[FAIL] Node.js version: ${currentVersion} is too old. Fix: Install Node.js LTS (v20+) from https://nodejs.org`);
  return false;
}

// Check 2: Verify npm is installed and working
function checkNpmVersion() {
  const npmVersion = runCommand('npm --version');
  if (npmVersion) {
    console.log(`[PASS] npm version: v${npmVersion}`);
    return true;
  }
  console.log('[FAIL] npm is not found. Fix: Reinstall Node.js which includes npm.');
  return false;
}

// Check 3: Verify Git is installed
function checkGitInstalled() {
  const gitVersion = runCommand('git --version');
  if (gitVersion) {
    console.log(`[PASS] Git installed: ${gitVersion}`);
    return true;
  }
  console.log('[FAIL] Git is not installed. Fix: Download and install Git from https://git-scm.com');
  return false;
}

// Check 4: Verify Git user.name and user.email are configured
function checkGitUser() {
  const userName = runCommand('git config --get user.name');
  const userEmail = runCommand('git config --get user.email');

  if (userName && userEmail) {
    console.log(`[PASS] Git user configured: ${userName} <${userEmail}>`);
    return true;
  }
  console.log('[FAIL] Git user not configured. Fix: Run git config --global user.name "Your Name" && git config --global user.email "you@example.com"');
  return false;
}

// Check 5: Verify GitHub connection / credential manager
function checkGitHubConnected() {
  const credentialHelper = runCommand('git config --get credential.helper');
  const sshTest = runCommand('ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new -T git@github.com');
  const ghStatus = runCommand('gh auth status');

  const isConnected = credentialHelper.length > 0 || sshTest.includes('successfully authenticated') || ghStatus.includes('Logged in to github.com');

  if (isConnected) {
    const method = credentialHelper ? `Git Credential Manager (${credentialHelper})` : (sshTest ? 'SSH' : 'GitHub CLI');
    console.log(`[PASS] GitHub credentials connected via: ${method}`);
    return true;
  }
  console.log('[FAIL] No GitHub credentials detected. Fix: Run git config --global credential.helper manager OR authenticate GitHub CLI.');
  return false;
}

// Check 6: Verify .gitignore protects .env and node_modules
function checkGitIgnore() {
  const gitignorePath = path.join(__dirname, '..', '.gitignore');
  if (!fs.existsSync(gitignorePath)) {
    console.log('[FAIL] .gitignore is missing. Fix: Create .gitignore at repository root.');
    return false;
  }
  const content = fs.readFileSync(gitignorePath, 'utf8');
  const protectsEnv = content.includes('.env');
  const protectsNodeModules = content.includes('node_modules');

  if (protectsEnv && protectsNodeModules) {
    console.log('[PASS] .gitignore protects .env and node_modules in both backend and frontend');
    return true;
  }
  console.log('[FAIL] .gitignore missing required entries. Fix: Add .env and node_modules to .gitignore');
  return false;
}

// Check 7: Helper to verify keys in a specific .env file
function verifyEnvKeys(filePath, requiredKeys) {
  if (!fs.existsSync(filePath)) {
    return { exists: false, missing: requiredKeys };
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const presentKeys = new Set();
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const key = trimmed.split('=')[0].trim();
      presentKeys.add(key);
    }
  }
  const missing = requiredKeys.filter((key) => !presentKeys.has(key));
  return { exists: true, missing };
}

// Check 7 main: Verify .env files exist with required keys
function checkEnvFiles() {
  const backendEnv = path.join(__dirname, '..', 'backend', '.env');
  const frontendEnv = path.join(__dirname, '..', 'frontend', '.env');

  const backendCheck = verifyEnvKeys(backendEnv, ['PORT', 'MONGO_URI', 'FRONTEND_ORIGIN']);
  const frontendCheck = verifyEnvKeys(frontendEnv, ['VITE_API_URL']);

  if (!backendCheck.exists || backendCheck.missing.length > 0) {
    console.log(`[FAIL] backend/.env missing or incomplete. Fix: Copy backend/.env.example to backend/.env and ensure keys: PORT, MONGO_URI, FRONTEND_ORIGIN`);
    return false;
  }
  if (!frontendCheck.exists || frontendCheck.missing.length > 0) {
    console.log(`[FAIL] frontend/.env missing or incomplete. Fix: Copy frontend/.env.example to frontend/.env and ensure keys: VITE_API_URL`);
    return false;
  }

  console.log('[PASS] .env files present with all required keys in backend and frontend');
  return true;
}

// Check 8: Verify no secrets are tracked by Git
function checkSecretsNotTracked() {
  const trackedFiles = runCommand('git ls-files');
  const lines = trackedFiles.split('\n').filter(Boolean);
  const trackedEnv = lines.filter((file) => file.endsWith('.env') || file.includes('/.env'));

  if (trackedEnv.length === 0) {
    console.log('[PASS] No secrets or .env files are tracked by Git');
    return true;
  }
  console.log(`[FAIL] Tracked .env files found: ${trackedEnv.join(', ')}. Fix: Run git rm --cached ${trackedEnv.join(' ')}`);
  return false;
}

// Main execution function running all prerequisite checks
function main() {
  console.log('====================================================');
  console.log('   PREREQUISITE VERIFICATION (npm run check:setup)  ');
  console.log('====================================================\n');

  const results = [
    checkNodeVersion(),
    checkNpmVersion(),
    checkGitInstalled(),
    checkGitUser(),
    checkGitHubConnected(),
    checkGitIgnore(),
    checkEnvFiles(),
    checkSecretsNotTracked()
  ];

  console.log('\n----------------------------------------------------');
  const allPassed = results.every(Boolean);
  if (allPassed) {
    console.log('OVERALL STATUS: PASS — All prerequisites are satisfied!');
    console.log('====================================================\n');
    process.exit(0);
  } else {
    console.log('OVERALL STATUS: FAIL — Please address the failed items above.');
    console.log('====================================================\n');
    process.exit(1);
  }
}

main();
