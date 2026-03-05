const listURL = "https://kea-alt-del.dk/t7/api/categories";
const listContainer = document.querySelector(".category_list_container");

function getCategories() {
  fetch(listURL).then((res) => res.json().then((categories) => showCategories(categories)));
}

function showCategories(categories) {
  listContainer.innerHTML = "";

  categories.forEach((category) => {
    listContainer.innerHTML += `
      <article class="category">
        <a href="productlist.html?category=${category.category}">
          <h3>${category.category}</h3>
        </a>
      </article>
    `;
  });
}

getCategories();
