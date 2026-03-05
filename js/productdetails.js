const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

const productURL = "https://kea-alt-del.dk/t7/api/products/" + id;
const productcontainer = document.querySelector(".product_details");

function getData() {
  fetch(productURL).then((res) => res.json().then((data) => show(data)));
}

function show(data) {
  productcontainer.innerHTML = `
    <div class="produkt">
            <div>
                <img src="https://kea-alt-del.dk/t7/images/webp/640/${data.id}.webp" alt="Produktbillede">
            </div>
            <div>
                <h1>Product Information</h1>
                <h2>Category</h2>
                <h3>${data.subcategory}</h3>
                <h2>Model Name</h2>
                <h3>${data.variantname}</h3>
                <h2>Color</h2>
                <h3>${data.basecolour}</h3>
                <h2>Inventory Number</h2>
                <h3>${data.relid}</h3>
                <h2>Price:</h2>
                <h3>${data.price} kr.</h3>
                <div>
                
                <H2 class="select_2">Select Size</H2>

                    <div class="select_size">
                        <div class="size">
                            <h4>XS</h4>
                        </div>

                        <div class="size">
                            <h4>S</h4>
                        </div>

                        <div class="size">
                            <h4>M</h4>
                        </div>

                        <div class="size">
                            <h4>L</h4>
                        </div>

                        <div class="size">
                            <h4>XL</h4>
                        </div>

                        <div class="size">
                            <h4>XXL</h4>
                        </div>
                    </div>
                </div>

            </div>
        </div>

  `;
}

getData();

//  <div class="produkt">
//             <div>
//                 <img src="img/tshirt.webp" alt="">
//             </div>
//             <div>
//                 <h1>Product Information</h1>
//                 <h2>Model Name</h2>
//                 <h3>Men's Dri-FIT Short-Sleeve Football Top</h3>
//                 <h2>Color</h2>
//                 <h3>Black/Black/White/White</h3>
//                 <h2>Inventory Number</h2>
//                 <h3>1163</h3>
//                 <div>

//                     <H2 class="select_2">Select Size</H2>

//                     <div class="select_size">
//                         <div class="size">
//                             <h4>XS</h4>
//                         </div>

//                         <div class="size">
//                             <h4>S</h4>
//                         </div>

//                         <div class="size">
//                             <h4>M</h4>
//                         </div>

//                         <div class="size">
//                             <h4>L</h4>
//                         </div>

//                         <div class="size">
//                             <h4>XL</h4>
//                         </div>

//                         <div class="size">
//                             <h4>XXL</h4>
//                         </div>
//                     </div>
//                 </div>

//             </div>
