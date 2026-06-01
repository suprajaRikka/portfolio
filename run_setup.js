const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('========================================================');
console.log('Portfolio Automated Setup & Push Script for Supraja Rikka');
console.log('========================================================\n');

// 1. Copy Images
console.log('1. Copying portfolio images...');
const images = [
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\9f1151af-9e2a-4e88-bb39-affa6d3f6b34\\jpmorgan_portfolio_1780341272159.png',
    dest: path.join(__dirname, 'assets', 'img', 'portfolio', 'jpmorgan.png')
  },
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\9f1151af-9e2a-4e88-bb39-affa6d3f6b34\\bnymellon_portfolio_1780341285126.png',
    dest: path.join(__dirname, 'assets', 'img', 'portfolio', 'bnymellon.png')
  },
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\9f1151af-9e2a-4e88-bb39-affa6d3f6b34\\dell_portfolio_1780341479898.png',
    dest: path.join(__dirname, 'assets', 'img', 'portfolio', 'dell.png')
  },
  {
    src: 'C:\\Users\\supra\\.gemini\\antigravity-ide\\brain\\e65aa13b-35d9-40d4-887d-3bb26d85256b\\scalable_cloud_core_1780085039543.png',
    dest: path.join(__dirname, 'assets', 'img', 'hero', 'scalable_cloud_core.png')
  }
];

// Ensure directories exist
const imgDir = path.join(__dirname, 'assets', 'img', 'portfolio');
if (!fs.existsSync(imgDir)) {
  fs.mkdirSync(imgDir, { recursive: true });
}
const heroDir = path.join(__dirname, 'assets', 'img', 'hero');
if (!fs.existsSync(heroDir)) {
  fs.mkdirSync(heroDir, { recursive: true });
}

images.forEach(({ src, dest }) => {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`[SUCCESS] Copied image to: ${path.relative(__dirname, dest)}`);
  } else {
    console.log(`[WARNING] Image source not found: ${src}`);
  }
});

// Trigent fallback image
const dellImg = path.join(imgDir, 'dell.png');
const trigentImg = path.join(imgDir, 'trigent.png');
if (fs.existsSync(dellImg)) {
  fs.copyFileSync(dellImg, trigentImg);
  console.log('[SUCCESS] Created fallback Trigent image using Dell base');
}

// 2. Copy Resume
console.log('\n2. Copying resume PDF...');
const resumeSrc = 'C:\\Users\\supra\\OneDrive\\Desktop\\Supraja Rikka_SDE.pdf';
const resumeDest = path.join(__dirname, 'assets', 'pdf', 'Supraja_Rikka_Resume.pdf');
const pdfDir = path.dirname(resumeDest);

if (!fs.existsSync(pdfDir)) {
  fs.mkdirSync(pdfDir, { recursive: true });
}

if (fs.existsSync(resumeSrc)) {
  fs.copyFileSync(resumeSrc, resumeDest);
  console.log('[SUCCESS] Resume copied successfully to assets/pdf/');
} else {
  console.log(`[WARNING] Resume PDF source not found at: ${resumeSrc}`);
}

// 3. Git Operations
console.log('\n3. Performing Git operations...');
try {
  console.log('- Initializing git repository...');
  execSync('git init', { stdio: 'inherit' });
  
  console.log('- Setting branch name to main...');
  execSync('git branch -M main', { stdio: 'inherit' });

  console.log('- Adding files to staging...');
  execSync('git add .', { stdio: 'inherit' });

  console.log('- Committing files...');
  execSync('git commit -m "Initial portfolio release with Java/Spring projects"', { stdio: 'inherit' });

  console.log('- Setting up GitHub remote...');
  try {
    execSync('git remote remove origin', { stdio: 'ignore' });
  } catch (e) {
    // Ignore if origin remote doesn't exist
  }
  execSync('git remote add origin https://github.com/suprajaRikka/portfolio.git', { stdio: 'inherit' });

  console.log('\n4. Pushing code to GitHub (https://github.com/suprajaRikka/portfolio)...');
  console.log('NOTE: If prompted, please complete authentication in your browser or terminal.');
  execSync('git push -u origin main', { stdio: 'inherit' });

  console.log('\n========================================================');
  console.log('SUCCESS! Everything has been copied and pushed to GitHub!');
  console.log('========================================================');
  console.log('\nYour portfolio repository link is:');
  console.log('https://github.com/suprajaRikka/portfolio');
  console.log('\nTo deploy it live on the web:');
  console.log('1. Open https://github.com/suprajaRikka/portfolio/settings/pages');
  console.log('2. Under "Build and deployment" -> "Source", select "Deploy from a branch".');
  console.log('3. Select the "main" branch and "/ (root)" folder, then click Save.');
  console.log('4. Within a few minutes, your site will be live at:');
  console.log('   https://suprajarikka.github.io/portfolio/');
  console.log('========================================================\n');

  // Clean up scripts after success
  const filesToDelete = [
    'copy_images.js',
    'copy_resume.js',
    'deploy.bat',
    'copy_resume.bat',
    'diff.patch'
  ];
  filesToDelete.forEach(file => {
    try {
      fs.unlinkSync(path.join(__dirname, file));
    } catch (e) {}
  });
  
  // Self delete
  fs.unlinkSync(__filename);
  console.log('(Setup script cleaned up after success)');

} catch (err) {
  console.error('\n[ERROR] An error occurred during Git execution:', err.message);
  console.log('\nTroubleshooting tips:');
  console.log('1. Make sure you have created an empty repository named "portfolio" under your account.');
  console.log('2. Make sure git is installed and in your PATH.');
  console.log('3. Run "node run_setup.js" again once ready.');
}
