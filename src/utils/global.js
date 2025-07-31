async function fetchUnsplashImages(keyword, perPage = 10) {
  const clientId =
    "812193ef71ca946e361ed541979a0cfd91e9419a19235fd05f51ea14233f020a";
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    keyword
  )}&per_page=${perPage}&client_id=${clientId}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Unsplash API error: ${response.status} ${response.statusText}`
      );
    }
    const data = await response.json();

    // Extract urls of regular size images
    const imageUrls = data.results.map((photo) => photo.urls.regular);
    return imageUrls;
  } catch (error) {
    console.error("Error fetching images from Unsplash:", error);
    return [];
  }
}

function toAscii(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ç/g, "c")
    .replace(/Ç/g, "C");
}

// function addKeywords(keyword = "36t.com") {
//   setTimeout(() => {
//     document.querySelectorAll("img").forEach((img) => (img.alt = "36t.com.png"));

//     // const keywordOne = "Junte-se ao 36t";
//     const keywordOne = "";
//     const keywordTwo = "Somente em 36t.com e 36t.";
//     document.querySelectorAll("p").forEach((p, i) => {
//       if (p.className.includes("hero-desc")) return;
//       if (i % 2) {
//         p.textContent = `${keywordTwo} ${p.textContent} ${keywordOne}`;
//         return;
//       }
//       p.textContent = `${keywordOne} ${p.textContent} ${keywordTwo}`;
//     });
//   }, 1);
// }
function addKeywords(
  keywordA = "Somente em 36t.com e 36t.",
  keywordB = "36t.com"
) {
  // setTimeout(() => {
  //   const keywordsDiv = document.querySelectorAll(".keywords");
  //   if (!keywordsDiv?.length) {
  //     return;
  //   }
  //   keywordsDiv.forEach((div) => {
  //     div.querySelectorAll("p").forEach((p, i) => {
  //       if (p.className.includes("hero-desc")) return;
  //       // if (i % 3 === 0) {
  //       //   p.textContent = `${keyword} ${p.textContent}`;
  //       //   return;
  //       // }
  //       // console.log(p, i);
  //       // TODO
  //       if (i % 2) {
  //         p.textContent = `${p.textContent} ${keywordB}`;
  //         return;
  //       }
  //       p.textContent = `${p.textContent} ${keywordA}`;
  //     });
  //   });
  // }, 0);
}
function addAlt(keyword = "36t.com") {
  // setTimeout(() => {
  //   document.querySelectorAll("img").forEach((img) => (img.alt = keyword));
  // }, 1);
}
export { fetchUnsplashImages, toAscii, addKeywords, addAlt };
