import fs from 'fs';
import path from 'path';
import sharp from 'sharp'; // Use sharp for image conversion to PNG
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const source = 'C:/Users/User/Documents/img-cartoon';
const dest = path.join(__dirname, 'src', 'assets', 'img');

// Ensure the destination directory exists
if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });

function renameAndConvertToPng(src, dest) {
  const files = fs.readdirSync(src);
  let counter = 1;

  files.forEach(file => {
    const srcPath = path.join(src, file);
    if (fs.lstatSync(srcPath).isFile()) {
      const newFileName = `img (${counter}).png`;
      const destPath = path.join(dest, newFileName);

      // Convert to PNG using sharp
      sharp(srcPath)
        .toFormat('png')
        .toFile(destPath)
        .then(() => {
          console.log(`Converted and renamed: ${file} -> ${newFileName}`);
        })
        .catch(err => {
          console.error(`Error converting ${file}:`, err);
        });

      counter++;
    }
  });
}

// Convert and rename
renameAndConvertToPng(source, dest);

console.log('Conversion and renaming complete.');
