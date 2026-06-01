const fs = require('fs');
const path = require('path');

const source = 'C:\\Users\\supra\\OneDrive\\Desktop\\Supraja Rikka_SDE.pdf';
const dest = path.join(__dirname, 'assets', 'pdf', 'Supraja_Rikka_Resume.pdf');

// Ensure destination folder exists
const destDir = path.dirname(dest);
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

fs.copyFile(source, dest, (err) => {
    if (err) {
        console.error('Error copying file:', err);
        process.exit(1);
    }
    console.log('Resume copied successfully to:', dest);
    // Delete this temporary script
    fs.unlinkSync(__filename);
});
