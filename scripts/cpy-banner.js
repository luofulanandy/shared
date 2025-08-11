import fs from "fs";
import path from "path";
import sharp from "sharp"; // Use sharp for image conversion to PNG
import { fileURLToPath } from "url";
import { keyword } from "../src/data.js";
// ******************************
// 取素材圖 (todo)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// const source = "H:\\.shortcut-targets-by-id\\1YmagolqU1bvOo9NG8bBy8lcThbUc042E\\詳情頁主圖800×800，400x400";
const source =
  "G:\\.shortcut-targets-by-id\\1W6WWQZicZYAjXTc8N-dm_2tQhqZNoRhK\\SE美編網站圖檔\\3D卡通\\1920x1080";
const usedFolder = path.join(source, "使用過_Andy");
const dest = path.join(__dirname, "public", "banner");

// Ensure the destination and used folders exist
if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
if (!fs.existsSync(usedFolder)) fs.mkdirSync(usedFolder, { recursive: true });

// Delete existing files in public/banner folder
if (fs.existsSync(dest)) {
  const existingFiles = fs.readdirSync(dest);
  existingFiles.forEach((file) => {
    const filePath = path.join(dest, file);
    if (fs.lstatSync(filePath).isFile()) {
      fs.unlinkSync(filePath);
      console.log(`Deleted existing file: ${file}`);
    }
  });
  console.log("Cleared existing files from public/banner folder");
}

// Get number of images to process from command line args
const numImages = parseInt(process.argv[2], 10) || Infinity;
console.log(`Processing ${numImages} images`);
// 1. Move the target files to 使用過, don't change name
const files = fs.readdirSync(source);
const imageFiles = files
  .filter((f) => /\.(jpg|jpeg|png|svg)$/i.test(f))
  .slice(0, numImages);

// Check if any image files were found
if (imageFiles.length === 0) {
  console.error(`No image files found in source directory`);
  // console.error(`No image files found in source directory: ${source}`);
  console.log(
    "Available files:",
    files.filter((f) => /\.(jpg|jpeg|png|svg)$/i.test(f))
  );
  process.exit(0);
}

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

// jpg 比 png 小
function renameAndConvertToJpg(src, dest, files) {
  let counter = 1;
  for (const file of files) {
    const srcPath = path.join(src, file);
    if (fs.lstatSync(srcPath).isFile()) {
      const newFileName = `banner-${keyword}-${counter}.jpg`;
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
