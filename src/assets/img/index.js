function getArray(n) {
  return Array.from({ length: n }, (_, i) => i + 1);
}
async function loadImages() {
  const files = getArray(20); // List your file numbers
  const imgArray = await Promise.all(
    files.map((num) => import(`./img (${num}).png`))
  );
  return imgArray.map((module) => module.default); // Extract the default exports of the modules
}

// Automatically load and export images
const imgs = await loadImages();
export default imgs;
