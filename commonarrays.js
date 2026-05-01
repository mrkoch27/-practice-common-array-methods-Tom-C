let drinks = ["Latte", "Tea", "Espresso"];
let pastry = ["Croissant", "Muffin", "Bagel"];

console.log(drinks.length);
console.log(pastry.length);

//

for (let i = 0; i < drinks.length; i++){
    console.log(drinks[i]);
}

for (let i = 0; i < pastry.length; i++){
    console.log(pastry[i]);
}

//

console.log(drinks[2]);
console.log(drinks[0]);
console.log(drinks[1]);

console.log(pastry[0]);
console.log(pastry[2]);
console.log(pastry[1]);

//

let drinksIndex = 1
let pastryIndex = 0

console.log(drinks[drinksIndex]);
console.log(pastry[pastryIndex]);

//

for (let i = 0; i < drinks.length; i++){
  console.log(drinks[i]);
}

for (let i = 0; i < pastry.length; i++){
    console.log(pastry[i]);
}

//

drinks.push("Coffee");
console.log(drinks);