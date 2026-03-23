// 1. Write a program to demonstrate how var, let, and const behave differently when declared inside a loop. **

// var

// for(var i=0;i<10;i++){
//     const show = ()=>{
//         console.log("var:",i)
//     };
//     show()
// }

// let

// for(let i=0;i<10;i++){
//     const show = ()=>{
//         console.log("let:",i)
//     };
//     show()
// }
// 2. Create a program that shows the difference between function scope of var and block scope of let.

// function  value(){
//     var a=10;
//     console.log(a)
// }
// value();

// {
//     let b=15;
//     console.log(b);
// }


// 3. Write a program to prove that re-declaring a variable with var works, but not with let or const.

// var a=10;
// var a=13;
// console.log(a)

// let b=10;
// let b=12;
// console.log(b)

// const c=10;
// const c=12;
// console.log(c)

// 4. Demonstrate a case where a const object can have its properties changed, even though reassignment is not allowed.

// const person={
//     name:"sucharita",
//     age:21
// }
// person.age=24;
// person.name="rimi"                      //changing a property
// person.city="kolkata"                   //adding a new property
// console.log(person)

// 5. Write a program showing how hoisting works differently for var vs let


// console.log(a)
// let a=10;

// console.log(b)
// var b=10;

// 6. Create a program where accessing a let variable before declaration throws a TDZ (Temporal Dead Zone) error.



// console.log(a)
// let a=10;

// console.log(b)
// var b=10;

// console.log(c)
// const c=10;

// 7. Demonstrate shadowing by declaring a variable inside a block that has the same name as an outer variable (with var and let).

// let a = 10;
// console.log(a);
// {
//     var a = 20;
//     console.log(a);
// }


//  var b = 50;
// console.log(b);
// {
//     let b = 60;
//     console.log(b);
// }

// name function work in hosting another function doesnot work
// 8. Write a program showing the effect of hoisting in function declarations vs function expressions. 

// hello()
// function hello(){
//     console.log("hello")  //hosting work
// }

// a()
// var a= function(){
//     console.log("hello")    //hosting doesnot work
// }