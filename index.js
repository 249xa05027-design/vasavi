const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];
const cart = [];
console.log(products[0].name);
console.log(products[0].stock);
const outofstock=products.filter(products=>products.stock===0);
console.log(outofstock[0].name);
console.log("\n");
for (const s of products) {
    console.log(s.name+" - Rs."+s.price);
}
const n=products.map(products => products.name );
console.log(n);
const p=products.filter(products => products.price<=2000).
map(products=>({name:products.name,
    price: products.price}));
console.log(p);
const p3=products.find(products => products.id===3);
console.log(p3);
const p100=products.find(products => products.id===100);
console.log(p100);
const pr=products.filter(products => products.stock>0).map
(products=>({Name: products.name}));
console.log(pr);
for (const { name, price } of products) {
    console.log(`${name} - Rs. ${price}`);
}

const [fp,sp]=products;
console.log(`First two products of the list are: ${fp.name},${sp.name}`);
const carts = [];

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (product === undefined) {
        console.log("Product not found");
        return;
    }

    if (product.stock <= 0) {
        console.log("Out of stock");
        return;
    }

    carts.push({
        id: product.id,
        name: product.name,
        price: product.price
    });

    product.stock -= 1;
    console.log(`${product.name} added to cart.`);
}

// Test calls
addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
carts.forEach(element => {
    console.log(`${element.id} ${element.name} ${element.price}`)
    
});
let total = 0;
for (const item of carts) {
    total += item.price;
}
const discount = total * 0.10;
const finalAmount = total - discount;
console.log(`Total: Rs. ${total.toFixed(2)}`);
console.log(`Discount (10%): Rs. ${discount.toFixed(2)}`);
console.log(`Final Amount: Rs. ${finalAmount.toFixed(2)}`);
const charger = { id: 6, name: "Charger", price: 700, stock: 12 };

const list11 = [...products];
list11.push(charger);
console.log("push():", list11.length, "products; last:", list11[list11.length - 1].name);

const list12 = [...products];
const popped = list12.pop();
console.log(" pop():", popped.name, "removed;", list12.length, "remain.");

const list13 = [...products];
list13.unshift(charger);
console.log(" unshift():", list13[0].name, "first;", list13.length, "products.");

const list14 = [...products];
const shifted = list14.shift();
console.log(" shift():", shifted.name, "removed;", list14.length, "remain.");

const firstThree = products.slice(0, 3);
console.log(
    firstThree.map(p => p.name).join(", ") + "; original length",
    products.length
);

const list16 = [...products];
const removed = list16.splice(2, 1);
console.log(" splice():", list16.length, "products remain;", removed[0].name, "removed.");

const mouse = products[1];
console.log("for...in:");
for (const key in mouse) {
    console.log(`${key}: ${mouse[key]}`);
}

const discountedProducts = products.map(product => ({
    ...product,
    price: product.price * 0.9
}));
console.log(
    `Mouse: Rs.${discountedProducts[1].price}; original price Rs.${products[1].price}.`
);