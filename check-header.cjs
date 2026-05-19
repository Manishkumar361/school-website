const fs = require('fs');

const fileBytes = fs.readFileSync('src/assets/school-heritage.jpg');
console.log(fileBytes.slice(0, 50).toString('hex'));
console.log(fileBytes.slice(0, 50).toString('ascii'));
