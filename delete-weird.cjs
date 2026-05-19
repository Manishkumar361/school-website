const fs = require('fs');

const strangeNames = [
  'public/about-campus.jpg (2).jpg',
  'public/about-campus.jpg.jpg',
  'public/campus-aerial-view-1.jpg',
  'public/event-stage-program,jpg (2)-1.jpg',
  'public/facilities-building.jpg.jpg',
  'public/faculty-team.jpg.jpg',
  'public/school-heritage.jpg.jpg',
  'public/student-activity.jpg.jpg'
];

strangeNames.forEach(f => {
  if (fs.existsSync(f)) {
    fs.unlinkSync(f);
    console.log(`Deleted ${f}`);
  }
});
