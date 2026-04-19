//  Functions 
// 1. Write a named function that checks whether a string is a palindrome or not. 
// function palindrome(string) {

//     for (let i = 0; i < string.length / 2; i++) {
//         for (let j = string.length - i - 1; j >= string.length / 2; j--) {

//             if (string[i] !== string[j]) {
//                 return "not palindrome";
//             }
//             break;
//         }
//     }
//     return "palindrome";
// }
// console.log(palindrome("maam"));
// 2. Create an arrow function that returns the factorial of a given number.   

// let factorial=(item)=>{

//     if (item === 0 || item === 1) {
//         return 1;
//     }
//     return item * factorial(item - 1); 
// }
// console.log(factorial(5));
// 3. Write an anonymous function that sorts an array of numbers in ascending order. 

// let ascendingNumber = [9, 12, 4, 10, 27];

// ascendingNumber.sort(function (a, b) {
//     return a - b;
// });

// console.log(ascendingNumber);
// 4. Create a higher-order function that takes another function as input and executes it 3 times.
// let callback = () => {
//     return "input"
// }
// let executesThreeTimes = (callback) => {
//     for (let i = 0; i < 3; i++) {
//         console.log(callback());

//     }
// }
// executesThreeTimes(callback);

// 5. Write a program where a function returns another function that adds a specific number to its argument (closure).


// 6. Demonstrate first-class functions by storing multiple functions in an array and calling them one by one.
// 7. Write a function that takes two numbers and a callback function, and applies the callback to those numbers (e.g., addition, subtraction).

// let  applies=(num1, num2, callback) =>{
//     return callback(num1, num2);
// }
// let  addition=(a, b)=> {
//     return a + b;
// }

// let  subtraction=(a, b)=> {
//     return a - b;
// }

// console.log(applies(10, 5, addition));
// console.log(applies(10, 5, subtraction));

// 8. Create a program where you use a default parameter to calculate compound interest (default interest  rate if not provided). 