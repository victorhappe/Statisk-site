const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");

const listURL = `https://kea-alt-del.dk/t7/api/products?category=${category}`;
const listContainer = document.querySelector(".produktliste_container");
const sortByPriceBtn = document.querySelector("#sortByPriceBtn");

function sortByPriceAsc() {
  console.log("sortByPriceAsc");
}

sortByPriceBtn.addEventListener("click", sortByPriceAsc);

function getProducts() {
  fetch(listURL).then((res) => res.json().then((products) => showProducts(products)));
}

function showProducts(products) {
  // Start med tom container
  listContainer.innerHTML = "";

  // products er et array af objekter
  products.forEach((product) => {
    listContainer.innerHTML += `
      <article class="image-container">
        <a href="productdetails.html?id=${product.id}">
          <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.productdisplayname}">
        </a>
        <h2>${product.productdisplayname}</h2>
        <p>${product.price} kr.</p>
        <a href="produkt.html?id=${product.id}">Read more</a>
      </article>
    `;
  });
}

getProducts();
