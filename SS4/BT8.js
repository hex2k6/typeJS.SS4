function calculateOrderTotal(order) {
    return order.items.reduce(function (total, item) {
        return total + item.product.price * item.quantity;
    }, 0);
}
// in đơn hàng
function printOrder(order) {
    console.log("Order ID: ".concat(order.orderId));
    console.log("Customer: ".concat(order.customerName));
    console.log("Items:");
    order.items.forEach(function (item) {
        var product = item.product.price * item.quantity;
        console.log("-".concat(item.product.name, " x ").concat(item.quantity, " = ").concat(product.toLocaleString(), "VND"));
    });
    var total = calculateOrderTotal(order);
    console.log("Total: ".concat(total.toLocaleString(), "VND"));
    if (order.note) {
        console.log("Note: ".concat(order.note));
    }
}
var T_shirt = { id: "1", name: "T-shirt", price: 200000 };
var Jeans = { id: "2", name: "Jeans", price: 500000 };
var order = {
    orderId: "ORD12345",
    customerName: "Nguyen Van A",
    items: [
        { product: T_shirt, quantity: 2 },
        { product: Jeans, quantity: 1 }
    ],
    note: "Please deliver by next week"
};
printOrder(order);
