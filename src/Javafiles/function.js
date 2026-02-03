// cart.js
export const cartIds = [];

export function sendIdToDashboard(id) {
    cartIds.push(id);
    console.log("Product ID added:", id); // this works immediately
}

