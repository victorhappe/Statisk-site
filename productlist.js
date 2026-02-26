const categoryList = document.querySelector("#productlist");

fetch("https://kea-alt-del.dk/t7/api/products")
  .then((res) => res.json())
  .then(showCategories);

function showCategories(categories) {
  categoryList.innerHTML = categories
    .map(
      (cat) => `
        <a class="category" href="produkt.html?category=${encodeURIComponent(cat.category)}">
          <h3>${cat.category}</h3>
        </a>
      `,
    )
    .join("");
}
