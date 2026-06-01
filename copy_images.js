const fs = require('fs');

const files = [
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\9f1151af-9e2a-4e88-bb39-affa6d3f6b34\\jpmorgan_portfolio_1780341272159.png',
    dest: 'C:\\Users\\supra\\Supraja_Portfolio\\assets\\img\\portfolio\\jpmorgan.png'
  },
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\9f1151af-9e2a-4e88-bb39-affa6d3f6b34\\bnymellon_portfolio_1780341285126.png',
    dest: 'C:\\Users\\supra\\Supraja_Portfolio\\assets\\img\\portfolio\\bnymellon.png'
  },
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\9f1151af-9e2a-4e88-bb39-affa6d3f6b34\\dell_portfolio_1780341479898.png',
    dest: 'C:\\Users\\supra\\Supraja_Portfolio\\assets\\img\\portfolio\\dell.png'
  }
];

files.forEach(({ src, dest }) => {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied: ${dest}`);
  } else {
    console.log(`Source not found: ${src}`);
  }
});

// Use dell.png as fallback for trigent
const dellSrc = 'C:\\Users\\supra\\Supraja_Portfolio\\assets\\img\\portfolio\\dell.png';
const trigentDest = 'C:\\Users\\supra\\Supraja_Portfolio\\assets\\img\\portfolio\\trigent.png';
if (fs.existsSync(dellSrc)) {
  fs.copyFileSync(dellSrc, trigentDest);
  console.log('Trigent image ready (using dell as base)');
}

// Delete this script
fs.unlinkSync(__filename);
console.log('Done! All images copied.');
