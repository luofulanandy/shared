import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ******************************
// 取LOGO圖 (這個做法僅限雙向同步才可)
const logoDir = "H:\\.shortcut-targets-by-id\\12eFB7-z4e4-x4ZFt3acw20NcLwzaVCa5\\公司網站資料\\SE美編網站圖檔\\LOGO\\ANDY";

// Get search argument from command line
const searchArg = process.argv[2];
if (!searchArg) {
  console.error("Usage: node cpy-logo.js <search_string>");
  console.error("Example: node cpy-logo.js <keyword>");
  process.exit(1);
}

console.log(`Searching for images containing: "${searchArg}"`);

try {
  if (!fs.existsSync(logoDir)) {
    console.error("Logo directory does not exist:", logoDir);
    process.exit(1);
  }

  const files = fs.readdirSync(logoDir);
  const imageFile = files.find((f) => 
    /\.(jpg|jpeg|png|svg)$/i.test(f) && 
    f.toLowerCase().includes(searchArg.toLowerCase())
  );

  if (imageFile) {
    const srcPath = path.join(logoDir, imageFile);
    // 1. Move the target file to 使用過, keep original name
    const usedFolder = path.join(logoDir, "使用過");
    if (!fs.existsSync(usedFolder)) {
      fs.mkdirSync(usedFolder, { recursive: true });
    }
    const usedDest = path.join(usedFolder, imageFile);
    fs.renameSync(srcPath, usedDest); // Move original file
    console.log(`Moved ${imageFile} to ${usedFolder}`);

    // 2. In 使用過, find exact file name and copy to public/img folder
    if (fs.existsSync(usedDest)) {
      const publicImgDir = path.join(__dirname, "public", "logo");
      if (!fs.existsSync(publicImgDir)) {
        fs.mkdirSync(publicImgDir, { recursive: true });
      }
      const copiedImgPath = path.join(publicImgDir, imageFile);
      fs.copyFileSync(usedDest, copiedImgPath);
      console.log(`Copied ${usedDest} to ${copiedImgPath}`);

      // 3. If successful, rename the img in public img folder to logo.png
      console.log(`Original file name: ${imageFile}`);
      const logoPublicPath = path.join(publicImgDir, "55c.png");
      fs.renameSync(copiedImgPath, logoPublicPath);
      console.log(`Renamed ${copiedImgPath} to ${logoPublicPath}`);
    } else {
      console.error(`File not found in 使用過: ${usedDest}`);
    }
  } else {
    console.error(`No image file found containing "${searchArg}" in`, logoDir);
    console.log("Available files:", files.filter(f => /\.(jpg|jpeg|png|svg)$/i.test(f)));
  }
} catch (err) {
  console.error("Error during logo copy process:", err);
  process.exit(1);
}