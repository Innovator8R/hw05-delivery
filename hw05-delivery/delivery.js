// delivery.js - works out the delivery fee for one order and prints the total.
// Rules: delivery is free for members and for orders of 50 GEL or more.
//        Otherwise it costs 3 GEL plus 0.5 GEL for every kilometre.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const normalFee = 3 + 0.5 * distanceKm;

// decision
let deliveryFee;

if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = normalFee;
}

// result
const finalTotal = orderTotal + deliveryFee;
console.log(`Your order is ${orderTotal} GEL, delivery is ${deliveryFee} GEL, so you pay ${finalTotal} GEL.`);