const productContainer = document.getElementById("productContainer");

async function getProducts() {
    try {
        const response = await fetch("https://dummyjson.com/prods");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const products = data.products;

        productContainer.innerHTML = products.map((product) => {
            const discountedPrice =
                product.price -
                (product.price * product.discountPercentage / 100);

            return `
                <article class="product-card">
                    <h2>${product.title}</h2>

                    <p>
                        <strong>Description:</strong>
                        ${product.description}
                    </p>

                    <p>
                        <strong>Rating:</strong>
                        ⭐ ${product.rating}
                    </p>

                    <p class="discount">
                        <strong>Discount:</strong>
                        ${product.discountPercentage}%
                    </p>

                    <p>
                        <strong>Original Price:</strong>
                        $${product.price.toFixed(2)}
                    </p>

                    <p class="price">
                        <strong>Discounted Price:</strong>
                        $${discountedPrice.toFixed(2)}
                    </p>

                    <p>
                        <strong>Category:</strong>
                        ${product.category}
                    </p>

                    <p>
                        <strong>Brand:</strong>
                        ${product.brand || "Not Available"}
                    </p>
                </article>
            `;
        }).join("");
    } catch (error) {
        productContainer.innerHTML =
            '<p class="status">Unable to load products. Please check your internet connection and try again.</p>';

        console.error("Error fetching products:", error);
    }
}

getProducts();
