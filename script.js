// Cart Data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

// Add Cart
function addToCart(product, price) {

    cart.push({
        name: product,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product + " added to cart!");
}

// Display Cart
function displayCart() {

    let cartTable = document.getElementById("cart");

    let total = 0;

    if (!cartTable) return;

    cartTable.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price;

        cartTable.innerHTML += `

            <tr>

                <td>
                    ${item.name}
                </td>

                <td>
                    ₱${item.price}
                </td>

                <td>

                    <button class="btn btn-danger btn-sm"
                    onclick="removeItem(${index})">

                        Remove

                    </button>

                </td>

            </tr>

        `;
    });

    document.getElementById("total").innerHTML = total;
}

// Remove
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    updateCartCount();
}

// Cart Count
function updateCartCount() {

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {

        cartCount.innerHTML = cart.length;
    }
}

// Contact Form
let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let message = document.getElementById("message").value.trim();

        let formMessage = document.getElementById("formMessage");

        if (
            name === "" ||
            email === "" ||
            message === ""
        ) {

            formMessage.innerHTML = "Please fill out all fields.";

            formMessage.style.color = "red";
        }

        else {

            formMessage.innerHTML = "Message sent successfully!";

            formMessage.style.color = "green";

            contactForm.reset();
        }
    });
}

// Ewallet
let paymentMethod = document.getElementById("paymentMethod");

if (paymentMethod) {

    paymentMethod.addEventListener("change", function() {

        let ewalletDetails = document.getElementById("ewalletDetails");

        if (
            this.value === "GCash" ||
            this.value === "Maya"
        ) {

            ewalletDetails.style.display = "block";
        }

        else {

            ewalletDetails.style.display = "none";
        }
    });
}

// Checkout
let checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let customerName = document.getElementById("customerName").value.trim();

        let customerPhone = document.getElementById("customerPhone").value.trim();

        let customerAddress = document.getElementById("customerAddress").value.trim();

        let paymentMethod = document.getElementById("paymentMethod").value;

        let ewalletNumber = document.getElementById("ewalletNumber");

        let ewalletName = document.getElementById("ewalletName");

        let checkoutMessage = document.getElementById("checkoutMessage");

        if (
            customerName === "" ||
            customerPhone === "" ||
            customerAddress === "" ||
            paymentMethod === ""
        ) {

            checkoutMessage.innerHTML =
            "Please complete all checkout details.";

            checkoutMessage.style.color = "red";
        }

        else if (
            (paymentMethod === "GCash" ||
            paymentMethod === "Maya") &&
            (
                ewalletNumber.value.trim() === "" ||
                ewalletName.value.trim() === ""
            )
        ) {

            checkoutMessage.innerHTML =
            "Please complete your e-wallet details.";

            checkoutMessage.style.color = "red";
        }

        else if (cart.length === 0) {

            checkoutMessage.innerHTML =
            "Your cart is empty.";

            checkoutMessage.style.color = "red";
        }

        else {

            checkoutMessage.innerHTML =
            "Order placed successfully!";

            checkoutMessage.style.color = "green";

            document.getElementById("trackingCard")
            .classList.remove("d-none");

            setTimeout(() => {

                document.getElementById("prepareStep")
                .classList.add("active-track");

            }, 2000);

            setTimeout(() => {

                document.getElementById("transitStep")
                .classList.add("active-track");

            }, 5000);

            setTimeout(() => {

                document.getElementById("deliveredStep")
                .classList.add("active-track");

            }, 8000);

            cart = [];

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

            updateCartCount();

            checkoutForm.reset();
        }
    });
}