import {
    saveCart,
    getCart
}
from "./storage.js";

let cart = getCart();

export function addToCart(product) {

    cart.push(product);

    saveCart(cart);
}