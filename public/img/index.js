const newModules = import.meta.glob("./img-*.jpg", { eager: true });

const imgs = Object.keys(newModules)
  .sort((a, b) => {
    const numA = Number(a.match(/img-(\d+)\.jpg/)?.[1]);
    const numB = Number(b.match(/img-(\d+)\.jpg/)?.[1]);
    return numA - numB;
  })
  .map((key) => {
    const fileName = key.replace(/^\.\//, ""); // Remove leading ./
    return `/img/${fileName}`;
  });
export default imgs;
