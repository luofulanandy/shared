const modules = import.meta.glob("./img\\ \\(*\\).jpg", { eager: true });

const imgs = Object.keys(modules)
  .sort((a, b) => {
    // Extract the number inside parentheses for sorting: img (3).png
    const numA = Number(a.match(/\((\d+)\)/)?.[1]);
    const numB = Number(b.match(/\((\d+)\)/)?.[1]);
    return numA - numB;
  })
  .map((key) => modules[key].default.replace("/public", ""));
console.log(imgs);
export default imgs;
