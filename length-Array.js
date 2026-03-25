/*Tasks
Task 1: Create the Order System
Create two arrays:
● The drinks array stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The pastry array stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).
Task 2: Log the number of drinks and number of pastries by using .length on each
row.
Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last
pastry. Do this for three combinations.
Task 4: Access Orders Dynamically with Variables
Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length.
Task 6: Add a New Order & Track Length Suppose a new order has been placed: a customer ordered a flat white. Add “flat
white” to the drinks category dynamically. Log the updated number of drinks after
the addition.
Declare two variables and use them with bracket notation to log the selected order
dynamically.
*/
//tasks 1
let orderDrinks= ["latte", "tea", "espresso"];
let orderPastries = ["croissants","muffins", "baggels"];
//tasks 2

console.log(orderDrinks.length);
console.log(orderPastries.length);

//task3


console.log(orderDrinks[0])
console.log(orderPastries[2])

//task4 

let pickDrink = orderDrinks[1]
let getPastries= orderPastries[0]
console.log(pickDrink);
console.log(getPastries)

//task 5
 for (let i=0; i<orderDrinks.length; i++){
    
    console.log(orderDrinks[i])
 }
//task 6
orderDrinks[3]= "caffe latte"
console.log(orderDrinks)