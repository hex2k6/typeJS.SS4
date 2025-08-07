type Product = {
  productId: string;
  productName: string;
  price: number;
  catagory:{
    id: string;
    name: string;
  }
  discount?: number;
};
let listProduct: Product[] = [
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
,{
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
function applyDiscount(product: Product): number{
    if (product.discount) {
        return product.price * (1 - product.discount);
    }
    return product.price;
}
//  hàm infor sản phẩm
function printProductInfo(product: Product): void {
    const finalPrice = applyDiscount(product);
    console.log(`Ten: ${product.productName}`);
    console.log(`Giá gốc: ${product.price}`);
    console.log(`Giá sau giảm: ${finalPrice}`);
    console.log(`Danh mục: ${product.catagory.name}`);
}
for (const product of listProduct) {
    printProductInfo(product);
    console.log('-------------------'); 
}