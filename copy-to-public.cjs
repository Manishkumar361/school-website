const fs = require('fs');
const path = require('path');

const srcDir = 'src/assets';
const pubDir = 'public';

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.jpg'));

for (const file of files) {
  fs.copyFileSync(path.join(srcDir, file), path.join(pubDir, file));
  console.log(`Overwrote ${path.join(pubDir, file)} with valid copy`);
}
