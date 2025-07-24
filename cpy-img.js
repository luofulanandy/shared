import fs from "fs";
import path from "path";
import sharp from "sharp"; // Use sharp for image conversion to PNG
import { fileURLToPath } from "url";
// ******************************
// 取素材圖 (todo)
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// const source = "H:\\.shortcut-targets-by-id\\1YmagolqU1bvOo9NG8bBy8lcThbUc042E\\詳情頁主圖800×800，400x400";
const source =
  "H:\\.shortcut-targets-by-id\\1I5Sh1wRs7zrpUBrpwBFKoRO6H1Bw2Er9\\512x512";
const usedFolder = path.join(source, "使用過_Andy");
const dest = path.join(__dirname, "src", "assets", "img");

// Ensure the destination and used folders exist
if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
if (!fs.existsSync(usedFolder)) fs.mkdirSync(usedFolder, { recursive: true });

// Get number of images to process from command line args
const numImages = parseInt(process.argv[2], 10) || Infinity;

// 1. Move the target files to 使用過, don't change name
const files = fs.readdirSync(source);
const imageFiles = files.filter((f) => /\.(jpg|jpeg|png|svg)$/i.test(f)).slice(0, numImages);

// Track files moved in this run
const movedFiles = [];

imageFiles.forEach((imageFile) => {
  const srcPath = path.join(source, imageFile);
  const usedDest = path.join(usedFolder, imageFile);
  if (fs.existsSync(srcPath)) {
    fs.renameSync(srcPath, usedDest); // Move original file
    console.log(`Moved ${imageFile} to ${usedFolder}`);
    movedFiles.push(imageFile);
  }
});

function getNextImageIndex(dest) {
  const files = fs.readdirSync(dest);
  let maxIndex = 0;
  const regex = /^img \((\d+)\)\.jpg$/i;
  for (const file of files) {
    const match = file.match(regex);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxIndex) maxIndex = num;
    }
  }
  return maxIndex + 1;
}

function renameAndConvertToJpg(src, dest, files) {
  let counter = getNextImageIndex(dest);
  for (const file of files) {
    const srcPath = path.join(src, file);
    if (fs.lstatSync(srcPath).isFile()) {
      const newFileName = `img (${counter}).jpg`;
      const destPath = path.join(dest, newFileName);

      // Convert to JPG using sharp
      sharp(srcPath)
        .toFormat("jpeg")
        .toFile(destPath)
        .then(() => {
          console.log(`Converted and renamed: ${file} -> ${newFileName}`);
        })
        .catch((err) => {
          console.error(`Error converting ${file}:`, err);
        });

      counter++;
    }
  }
}

// Convert and rename only the files moved in this run
renameAndConvertToJpg(usedFolder, dest, movedFiles);
