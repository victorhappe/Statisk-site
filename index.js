const categoryList = document.querySelector("#categoryList");

fetch("https://kea-alt-del.dk/t7/api/categories")
  .then((res) => res.json())
  .then(showCategories);

function showCategories(categories) {
  categoryList.innerHTML = categories
    .map(
      (cat) => `
        <a class="category" href="produktliste.html?category=${encodeURIComponent(cat.category)}">
          <h3>${cat.category}</h3>
        </a>
      `,
    )
    .join("");
}
