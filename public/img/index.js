// Support both old pattern img (n).jpg and new pattern img-n.jpg
// const oldModules = import.meta.glob("./img (*.jpg", { eager: true });
const newModules = import.meta.glob("./img-*.jpg", { eager: true });

// Combine both patterns
const allModules = { ...newModules };

const imgs = Object.keys(allModules)
  .sort((a, b) => {
    // Extract the number for sorting: img (3).jpg or img-3.jpg
    const numA = Number(
      a.match(/\((\d+)\)/)?.[1] || a.match(/img-(\d+)\.jpg/)?.[1]
    );
    const numB = Number(
      b.match(/\((\d+)\)/)?.[1] || b.match(/img-(\d+)\.jpg/)?.[1]
    );
    return numA - numB;
  })
  .map((key) => {
    // Create clean URLs without any query parameters
    const fileName = key.replace(/^\.\//, ""); // Remove leading ./
    return `/img/${fileName}`;
  });
export default imgs;
