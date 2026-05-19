const fs = require('fs');
const files = fs.readdirSync('public').filter(f => f.endsWith('.jpg'));
files.forEach(f => {
  const bytes = fs.readFileSync(`public/${f}`);
  console.log(`${f}: ${bytes.slice(0, 4).toString('hex')} (size: ${bytes.length})`);
});
