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

// 1. Move the target files to 使用過, don't change name
const files = fs.readdirSync(path.dirname(source));
const imageFiles = files.filter((f) => /\.(jpg|jpeg|png|svg)$/i.test(f));

imageFiles.forEach((imageFile) => {
  const srcPath = path.join(path.dirname(source), imageFile);
  const usedDest = path.join(usedFolder, imageFile);
  if (fs.existsSync(srcPath)) {
    fs.renameSync(srcPath, usedDest); // Move original file
    console.log(`Moved ${imageFile} to ${usedFolder}`);

    // 2. In 使用過, find exact file name and copy to src/assets/img folder
    if (fs.existsSync(usedDest)) {
      const destPath = path.join(dest, imageFile);
      fs.copyFileSync(usedDest, destPath);
      console.log(`Copied ${usedDest} to ${destPath}`);
    } else {
      console.error(`File not found in 使用過: ${usedDest}`);
    }
  }
});

// jpg 比 png 小
function renameAndConvertToJpg(src, dest) {
  const files = fs.readdirSync(src);
  let counter = 1;

  files.forEach((file) => {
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
  });
}

// Convert and rename
renameAndConvertToJpg(source, dest);
