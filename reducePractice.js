const orders = [
    { id: 1, product: "Laptop", price: 50000, quantity: 1 },
    { id: 2, product: "Mouse", price: 1000, quantity: 2 },
    { id: 3, product: "Keyboard", price: 2000, quantity: 1 },
    { id: 4, product: "Monitor", price: 15000, quantity: 2 }
];

const totalPrice = orders.reduce((total, orders) => {
    return total + orders.price;
}, 0)
console.log(totalPrice);

const totalQuantity = orders.reduce((quantity, orders) => {
    return quantity + orders.quantity
}, 0);
console.log(totalQuantity)

const totalOrderValue = orders.reduce((total, order) => {
    return total + (order.price * order.quantity)
}, 0)
console.log(totalOrderValue);

const decidedPrice = orders.reduce((count, orders) => {
    if(orders.price > 5000) return count + 1;
    return count;
}, 0)
console.log(decidedPrice);

const summary = orders.reduce((result, order) => {
    result.totalQuantity += order.quantity;
    result.totalOrderValue += order.price * order.quantity;

    return result;
}, {
    totalQuantity: 0,
    totalOrderValue: 0
})
console.log(summary);

