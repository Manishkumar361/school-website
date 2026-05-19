const fs = require('fs');
const path = require('path');

const mappings = {
  'public/about-campus.jpg.jpg': 'src/assets/about-campus.jpg',
  'public/campus-aerial-view-1.jpg': 'src/assets/campus-aerial-view.jpg',
  'public/event-stage-program,jpg (2)-1.jpg': 'src/assets/event-stage-program.jpg',
  'public/facilities-building.jpg.jpg': 'src/assets/facilities-building.jpg',
  'public/faculty-team.jpg.jpg': 'src/assets/faculty-team.jpg',
  'public/school-heritage.jpg.jpg': 'src/assets/school-heritage.jpg',
  'public/student-activity.jpg.jpg': 'src/assets/student-activity.jpg',
  'public/about-campus.jpg (2).jpg': 'src/assets/school-main-gate.jpg'
};

for (const [src, dest] of Object.entries(mappings)) {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${src} -> ${dest}`);
    
    // Check if valid
    const bytes = fs.readFileSync(dest);
    console.log(`- Header: ${bytes.slice(0,4).toString('hex')}`);
  } else {
    console.log(`NOT FOUND: ${src}`);
  }
}
