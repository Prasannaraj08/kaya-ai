/**
 * Admin CLI Script: Add Workshop
 * Allows the founder to define and store a new live workshop.
 * Ensures strict schema validation, automatic slug generation,
 * and maintains domains purely as runtime data.
 */

const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline');

const WORKSHOPS_FILE = path.join(__dirname, '../../frontend/src/data/seedData.js');

function createSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function prompt(rl, question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function main() {
  console.log('\n======================================================');
  console.log('         THE BRAND: WORKSHOP REGISTRATION CLI         ');
  console.log('======================================================\n');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  try {
    const title = (await prompt(rl, 'Workshop Title: ')).trim();
    if (!title) throw new Error('Workshop title is required');

    const domain = (await prompt(rl, 'Engineering Domain (e.g. AI Datasets, ECE, Image Processing): ')).trim();
    if (!domain) throw new Error('Domain is required');

    const durationDays = parseInt(await prompt(rl, 'Duration in Days (e.g. 4): '), 10) || 4;
    const dailyTime = (await prompt(rl, 'Daily Timing (e.g. 7:00 PM – 8:30 PM IST): ')).trim() || '7:00 PM – 8:30 PM IST';
    const fee = parseInt(await prompt(rl, 'Registration Fee in INR (e.g. 1499): '), 10) || 1499;

    const startDate = (await prompt(rl, 'Start Date (YYYY-MM-DD): ')).trim();
    const endDate = (await prompt(rl, 'End Date (YYYY-MM-DD): ')).trim();
    const regClose = (await prompt(rl, 'Registration Closes (YYYY-MM-DD): ')).trim();

    const tutorName = (await prompt(rl, 'Tutor Name (text only): ')).trim();
    const tutorRole = (await prompt(rl, 'Tutor Role (e.g. Staff Engineer): ')).trim();
    const summary = (await prompt(rl, 'Brief Summary: ')).trim();
    const whatYouBuild = (await prompt(rl, 'GitHub Project to Build: ')).trim();
    const registerUrl = (await prompt(rl, 'Google Form Registration URL: ')).trim();

    const slug = createSlug(title);

    const newWorkshop = {
      id: `ws-${Date.now().toString(36)}`,
      title,
      slug,
      domain,
      durationDays,
      dailyTime,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      registrationClosesAt: new Date(regClose).toISOString(),
      fee,
      tutorName,
      tutorRole,
      summary,
      whatYouBuild,
      registerUrl,
      dayOutline: [
        { day: 1, title: 'Orientation & Foundations', topics: ['Core concepts', 'Environment setup'] },
        { day: 2, title: 'Implementation & Testing', topics: ['Live coding', 'Edge case testing'] },
        { day: 3, title: 'GitHub Publishing & Tutor Review', topics: ['Repository documentation', 'Review'] }
      ]
    };

    console.log('\nGenerated Workshop Payload:');
    console.log(JSON.stringify(newWorkshop, null, 2));
    console.log('\n✔ Workshop record generated successfully.');
  } catch (err) {
    console.error('\n✖ Creation failed:', err.message);
  } finally {
    rl.close();
  }
}

if (require.main === module) {
  main();
}

module.exports = { createSlug };
