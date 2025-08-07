type Product = {
    readonly id: string;
    name: string;
    price: number;
};

type OrderItem = {
    product: Product;
    quantity: number;
};

type Order = {
    orderId: string;
    customerName: string;
    items: OrderItem[];
    note?: string;
};
function calculateOrderTotal(order: Order): number {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
// in đơn hàng
function printOrder(order: Order): void {
    console.log(`Order ID: ${order.orderId}`);
    console.log(`Customer: ${order.customerName}`);
    console.log("Items:");

    order.items.forEach((item) => {
        const product = item.product.price * item.quantity;
        console.log(`-${item.product.name} x ${item.quantity} = ${product.toLocaleString()}VND`);
    });
    const total = calculateOrderTotal(order);
    console.log(`Total: ${total.toLocaleString()}VND`);
    if (order.note) {
        console.log(`Note: ${order.note}`);
    }
}
let T_shirt: Product ={id : "1", name: "T-shirt", price: 200000};
let Jeans: Product = {id: "2", name: "Jeans", price: 500000};

let order: Order = {
    orderId: "ORD12345",
    customerName: "Nguyen Van A",
    items: [
        { product: T_shirt, quantity: 2 },
        { product: Jeans, quantity: 1 }
    ],
    note: "Please deliver by next week"
};
printOrder(order);