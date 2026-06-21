const products = [
    {
        name: "Mobile",
        price: 200
    },
    {
        name: "Laptop",
        price: 500
    }
];

let cart = [];

function addToCart(product){

    // Destructuring
    const { name, price } = product;

    // Spread Operator
    cart = [...cart, { name, price }];

    displayCart();
}

function displayCart(){

    const cartList = document.getElementById("cartList");

    cartList.innerHTML = "";

    let total = 0;

    for(let item of cart){

        cartList.innerHTML += `
            <li>
                ${item.name} - $${item.price}
            </li>
        `;

        total += item.price;
    }

    document.getElementById("total").innerText =
    `Total: $${total}`;
}