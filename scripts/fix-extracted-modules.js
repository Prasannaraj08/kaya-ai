const fs = require('node:fs');
const path = require('node:path');

const base = path.join(__dirname, '..', 'backend', 'node_modules');
if (!fs.existsSync(base)) process.exit(0);

const entries = fs.readdirSync(base);
for (const entry of entries) {
  if (entry.startsWith('.')) {
    const match = entry.match(/^\.([a-zA-Z0-9_-]+)-[a-zA-Z0-9]+$/);
    if (match) {
      const realName = match[1];
      const src = path.join(base, entry);
      const dst = path.join(base, realName);
      if (!fs.existsSync(dst)) {
        try {
          fs.renameSync(src, dst);
          console.log(`Renamed ${entry} -> ${realName}`);
        } catch (e) {
          console.error(`Failed to rename ${entry}:`, e.message);
        }
      }
    }
  }
}
