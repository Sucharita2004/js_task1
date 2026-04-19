//  Conditional & Loop Statements 
// 1. Write a program that finds the largest of three numbers using only if-else (no Math.max).

// let largestNumber = (num1, num2, num3) => {
//     if (num1 > num2) {
//         if (num1 > num3) {
//             return num1
//         } else {
//             return num3
//         }
//     }else{
//         if(num2>num3){
//             return num2
//         }else{
//             return num3
//         }
//     }
// }
// console.log(largestNumber(60,45,12));


// 2. Use switch to build a simple calculator that can perform addition, subtraction, multiplication, and division.

// let result;
// let calculator = (item1, item2, operator) => {

//     switch (operator) {
//         case "+":
//             result = item1 + item2;
//             break;
//         case "-":
//             result = item1 - item2;
//             break;
//         case "*":
//             result = item1 * item2;
//             break;
//         case "/":
//             result = item1 / item2;
//             break;
//         default:
//             return ("not found")
//     }
//     return result;
// }
// console.log(calculator(25 ,15,"+"));
// console.log(calculator(25 ,10,"-"));
// console.log(calculator(25 ,10,"*"));
// console.log(calculator(25 ,10,"/"));

// 3. Write a program to print all even numbers between 1 and 50 using a for loop.

// let evenNumbers=()=>{
//     for(i=1;i<=50;i++){
//         if(i%2==0){
//            console.log(i);

//         }
//     }
// }
// evenNumbers();


//or


// let evenNumbers = () => {
//     for (i = 2; i <= 50; i += 2) {
//         console.log(i);
//     }
// }
// evenNumbers();


// 4. Write a program to print the multiplication table of a given number using a while loop.

// let multiplicationTable=(num)=>{
//     let i=1;
//     while(i<=10){
//         console.log(num*i);
//         i++;
//     }
// }
// multiplicationTable(2)

// 5. Use a do-while loop to repeatedly ask the user for input until they type "exit".



// 6. Write a program that iterates through an array of numbers and prints only the odd numbers using a for...of loop.

// let arr = [1, 2, 3, 4, 5, 6,7,8,9,10,11,12,13,14,15]
// let oddNumber=(arr)=>{
//     for (const ele of arr) {
//         if(ele%2!=0){
//             console.log(ele);   
//         }
        
//     }
// }
// oddNumber(arr);


// 7. Write a program to iterate through an object and print all key-value pairs using for...in.


// let obj={
//     name:"sucharita",
//     age:22,
//     location:"kolkata"
// }
// let  keyValuePairs=(obj)=>{
//     for (const key in obj) {
//         console.log(`${key} : ${obj[key]}`);
//     }
// }
// keyValuePairs(obj);

// 8. Write a program that calculates the sum of digits of a number using a loop (e.g., 123 → 1+2+3 = 6).






