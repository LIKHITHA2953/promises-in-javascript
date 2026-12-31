
function loadProducts() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const products = [
                { id: 1, name: "Laptop", price: 50000 },
                { id: 2, name: "Mobile", price: 20000 },
                { id: 3, name: "Headphones", price: 2000 },
                { id: 4, name: "Keyboard", price: 1500 },
                { id: 5, name: "Mouse", price: 800 }
            ];

            resolve(products);

        }, 1000);

    });

}


// Display Products
function displayProducts(products) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.dataset.id = product.id;

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <a href="#">Buy Now</a>
        `;

        container.appendChild(card);

    });

}


// Page Load
window.onload = function () {

    const container = document.getElementById("product-container");

    const refreshBtn = document.getElementById("refresh-btn");


    // Load products initially
    loadProducts()
        .then(products => {

            displayProducts(products);

        })
        .catch(error => {

            console.log("Error loading products:", error);

        });


    // Refresh Button
    refreshBtn.addEventListener("click", function (event) {

        event.stopPropagation();

        loadProducts()
            .then(products => {

                displayProducts(products);

                console.log("Data refreshed");

            })
            .catch(error => {

                console.log("Error refreshing products:", error);

            });

    });


    // Capturing Phase
    container.addEventListener("click", function () {

        console.log("capturing phase");

    }, { capture: true });


    // Event Delegation
    container.addEventListener("click", function (event) {

        event.stopPropagation();

        // Prevent default link action
        if (event.target.tagName === "A") {

            event.preventDefault();

        }

        // Identify clicked product card
        const card = event.target.closest(".product-card");

        if (card) {

            console.log("Product ID:", card.dataset.id);

            console.log(
                "Product Name:",
                card.querySelector("h3").textContent
            );

        }

    });


    // Bubbling Phase
    document.body.addEventListener("click", function () {

        console.log("bubbling phase");

    });

};
