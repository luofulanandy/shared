import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const source = 'C:/Users/User/Documents/img-cartoon';
const dest = path.join(__dirname, 'src', 'assets', 'img');

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  fs.readdirSync(src).forEach(item => {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    if (fs.lstatSync(srcPath).isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

function renameFilesToPng(directory) {
  const files = fs.readdirSync(directory);
  let counter = 1;

  files.forEach(file => {
    const currentPath = path.join(directory, file);
    if (fs.lstatSync(currentPath).isFile()) {
      const newFileName = `img (${counter}).png`;
      const newPath = path.join(directory, newFileName);
      fs.renameSync(currentPath, newPath);
      counter++;
    }
  });
}

// Copy and then rename
copyDir(source, dest);
renameFilesToPng(dest);

console.log('Copied and renamed files to img (n).png format.');
