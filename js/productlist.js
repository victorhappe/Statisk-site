const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");

const listURL = `https://kea-alt-del.dk/t7/api/products?category=${category}`;
const listContainer = document.querySelector(".produktliste_container");
const sortByPriceBtn = document.querySelector("#sortByPriceBtn");

let allProducts = [];

function getProducts() {
  fetch(listURL)
    .then((res) => res.json())
    .then((products) => {
      allProducts = products; // gem originaldata
      showProducts(allProducts);
    });
}

function showProducts(products) {
  listContainer.innerHTML = "";

  products.forEach((product) => {
    let soldOutBadge = "";
    let discountBadge = "";

    if (product.soldout) {
      soldOutBadge = `<span class="badge soldout">Sold Out</span>`;
    }

    if (product.discount) {
      discountBadge = `<span class="badge sale">Sale</span>`;
    }

    listContainer.innerHTML += `
      <article class="productCard">

        <div class="image-wrapper">
          ${soldOutBadge}
          ${discountBadge}

          <a href="productdetails.html?id=${product.id}">
            <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.productdisplayname}">
          </a>
        </div>

        <h2>${product.productdisplayname}</h2>
        <p>${product.price} kr.</p>
        <p>${product.discount} kr. discount </p>

        <a href="productdetails.html?id=${product.id}">Read more</a>

      </article>
    `;
  });
}

function sortByPriceAsc() {
  const sorted = [...allProducts].sort((a, b) => a.price - b.price);
  showProducts(sorted);
}

sortByPriceBtn.addEventListener("click", sortByPriceAsc);
getProducts();

// const listURL = `https://kea-alt-del.dk/t7/api/products?category=${category}`;
// const listContainer = document.querySelector(".produktliste_container");
// const sortByPriceBtn = document.querySelector("#sortByPriceBtn");

// function sortByPriceAsc() {
//   console.log("sortByPriceAsc");
// }

// sortByPriceBtn.addEventListener("click", sortByPriceAsc);

// function getProducts() {
//   fetch(listURL).then((res) => res.json().then((products) => showProducts(products)));
// }

// function showProducts(products) {
//   // Start med tom container
//   listContainer.innerHTML = "";

//   // products er et array af objekter
//   products.forEach((product) => {
//     listContainer.innerHTML += `
//       <article class="image-container">
//         <a href="productdetails.html?id=${product.id}">
//           <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.productdisplayname}">
//         </a>
//         <h2>${product.productdisplayname}</h2>
//         <p>${product.price} kr.</p>
//         <a href="produkt.html?id=${product.id}">Read more</a>
//       </article>
//     `;
//   });
// }

// getProducts();
