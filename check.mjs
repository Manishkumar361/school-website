const fs = require('fs');

const files = fs.readdirSync('src/assets');
files.forEach(f => {
  const stats = fs.statSync(`src/assets/${f}`);
  console.log(`${f}: ${stats.size} bytes`);
});
