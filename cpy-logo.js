

// ******************************
// 取LOGO圖 (這個做法僅限雙向同步才可)
const logoDir = "H:\\.shortcut-targets-by-id\\1ptRAy_wVAg69AldAFdeL7jwrCWzHMLpZ\\J1";
const files = fs.readdirSync(logoDir);
const imageFile = files.find((f) => /\.(jpg|jpeg|png|svg)$/i.test(f));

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
    const publicImgDir = path.join(__dirname, "public", "img");
    if (!fs.existsSync(publicImgDir)) {
      fs.mkdirSync(publicImgDir, { recursive: true });
    }
    const copiedImgPath = path.join(publicImgDir, imageFile);
    fs.copyFileSync(usedDest, copiedImgPath);
    console.log(`Copied ${usedDest} to ${copiedImgPath}`);

    // 3. If successful, rename the img in public img folder to logo.jpg
    const logoPublicPath = path.join(publicImgDir, "logo.jpg");
    fs.renameSync(copiedImgPath, logoPublicPath);
    console.log(`Renamed ${copiedImgPath} to ${logoPublicPath}`);
  } else {
    console.error(`File not found in 使用過: ${usedDest}`);
  }
} else {
  console.error("No image file found in", logoDir);
}