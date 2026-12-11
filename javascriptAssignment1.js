// STEP 1: Declare product variables

const productName = "Laptop";
const basePrice = 45000;
const discountPercent = 10;
const taxRate = 18;
const stockStatus = "in_stock";


// STEP 2: Calculate discounted price

function calculateDiscountedPrice(price, discount) {
    return price - (price * discount / 100);
}


// STEP 3: Calculate tax amount

function calculateTax(price, taxRate) {
    return price * taxRate / 100;
}


// STEP 4: Calculate final price

function calculateFinalPrice(price, discount, taxRate) {
    const discountedPrice = calculateDiscountedPrice(price, discount);
    const tax = calculateTax(discountedPrice, taxRate);

    return discountedPrice + tax;
}


// STEP 5: Check free shipping

function isFreeShipping(finalPrice) {
    if (finalPrice >= 500) {
        return "Free Shipping";
    } else {
        return "Shipping: Rs.49";
    }
}


// STEP 6: Check stock status

function getStockMessage(status) {
    if (status === "in_stock") {
        return "In Stock";
    } else if (status === "limited") {
        return "Limited Stock";
    } else if (status === "out of stock") {
        return "Out of Stock";
    } else {
        return "Invalid Stock Status";
    }
}


// STEP 7: Call functions

const discountedPrice = calculateDiscountedPrice(
    basePrice,
    discountPercent
);

const taxAmount = calculateTax(discountedPrice, taxRate);

const finalPrice = calculateFinalPrice(
    basePrice,
    discountPercent,
    taxRate
);

const shippingMessage = isFreeShipping(finalPrice);

const stockMessage = getStockMessage(stockStatus);


// STEP 8: Print complete price summary

console.log("----- PRODUCT PRICE SUMMARY -----");

console.log("Product Name:", productName);
console.log("Base Price: Rs.", basePrice);
console.log("Discounted Price: Rs.", discountedPrice);
console.log("Tax Amount: Rs.", taxAmount);
console.log("Final Price: Rs.", finalPrice);
console.log("Shipping:", shippingMessage);
console.log("Stock Status:", stockMessage);