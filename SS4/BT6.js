var listProduct = [
    {
        productId: "P1",
        productName: "ao thun nam",
        price: 200000,
        catagory: {
            id: "c1",
            name: "thoi trang nam"
        }
    },
    {
        productId: "P1",
        productName: "ao thun nam",
        price: 200000,
        catagory: {
            id: "c1",
            name: "thoi trang nam"
        }
    },
    {
        productId: "P1",
        productName: "ao thun nam",
        price: 200000,
        catagory: {
            id: "c1",
            name: "thoi trang nam"
        }
    }
];
// hàm giảm giá 
function applyDiscount(product) {
    if (product.discount) {
        return product.price * (1 - product.discount);
    }
    return product.price;
}
//  hàm infor sản phẩm
function printProductInfo(product) {
    var finalPrice = applyDiscount(product);
    console.log("Ten: ".concat(product.productName));
    console.log("Gi\u00E1 g\u1ED1c: ".concat(product.price));
    console.log("Gi\u00E1 sau gi\u1EA3m: ".concat(finalPrice));
    console.log("Danh m\u1EE5c: ".concat(product.catagory.name));
}
for (var _i = 0, listProduct_1 = listProduct; _i < listProduct_1.length; _i++) {
    var product = listProduct_1[_i];
    printProductInfo(product);
    console.log('-------------------');
}
