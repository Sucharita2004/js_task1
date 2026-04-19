// DAY 3: Operators 
// 1. Write a program to check if a number is odd or even without using the modulus operator (%). 

// let number = (num) => {

//     if ((num & 1) === 0) {
//         return ("Even");
//     } else {
//         return ("Odd");
//     }
//     return num;
// }
// console.log(number(8));

// 2. Use the ternary operator to classify a student’s grade based on their score.

// let studentGrade = (score) => {
//     return (score >= 90) ? "A" : (score >= 70) ? "B" : (score >= 55) ? "C" : (score > 40) ? "D" : "F";
// }
// console.log(studentGrade(70));


// 3. Demonstrate the difference between == and === by comparing variables of different data types.

// let a=10;
// let b=10;
// console.log(a==b);
// console.log(a===b);



// let a=10;
// let b="sucharita";
// console.log(a==b);
// console.log(a===b);


// 4. Write a program that swaps two numbers without using a third variable, only using arithmetic operators.

// let a = 10;
// let b = 20;

// a = a + b;    //10+20 =30
// b = a - b;        //30-20 =10
// a = a - b;        //30-10=20
// console.log("a =", a, "b =", b);



// 5. Use logical operators to check if a year is a leap year or not.

// let leapYear = (year) => {
//     if ((year % 4 === 0) && (year % 100 != 0) || (year % 400 === 0)) {
//         return ("leap year")
//     } else {
//         return ("not leap year")
//     }
// }
// console.log(leapYear(2005));

// 6. Demonstrate the use of the nullish coalescing operator (??) with multiple fallback values.

// let a;

// let print=()=>{
//     return b = a ?? "abcd"

// }
// console.log(print());




// 7. Write a program that uses bitwise operators to check if a given number is a power of 2.

let number = (num) => {

    if ((num & 1) === 0) {
        return ("Power of 2");
    } else {
        return ("Not power of 2");
    }
    return num;
}
console.log(number(7));


// 8. Write a program that calculates the area of a rectangle only if both length and breadth are greater than 0, using short-circuit evaluation (&&). 

// let rectangle=(length, breadth)=>{
//     if(length > 0 &&  breadth > 0){
//         return length * breadth;
//     }
//     return "Invalid Input"
// }
// console.log(rectangle(2, 3))