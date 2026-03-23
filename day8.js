// 1. Write a program that finds the largest and smallest elements in an array.

// largest

// let arr=[1,2,3,4,5,6,7,8,9,2,15]
// let result=arr.reduce((acc,curr)=>{
//     return acc>curr ? acc:curr
// })
// console.log("largest:",result)

// for loop

// let arr = [1, 2
// , 3, 4, 5, 6, 7, 8, 9, 2]
// let result = 0
// for (i = 0; i < arr.length; i++) {
//     if (arr[i]> result) {
//         result = arr[i]
//     }
// }
// console.log(result)



// // smallest

// let arr1=[1,2,3,4,5,6,7,8,9,2,15]
// let result1=arr1.reduce((acc,curr)=>{
//     return acc<curr ? acc:curr
// })
// console.log("smallest:",result1)


// for loop

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 2]
// let result = Number.MAX_VALUE
// for (i = 0; i <arr.length; i++) {
//     if (arr[i]<result) {
//         result = arr[i]
//     }
// }
// console.log(result)

// 2. Write a program that removes all duplicate elements from an array.

// let a=[1,2,2,2,3,3,4,5,5,6]
// let b=a.filter((item,index,arr)=>{
//     return arr.indexOf(item)==index
// })
// console.log(b)

// for loop

// let a=[1,2,2,3,3,4,4,5,,6,6,7,7]
// let b=[]
// for(i=0;i<a.length;i++){
//     if(a.indexOf(a[i])==i){
//         b.push(a[i])
//     }
// }
// console.log(b)

// arrow function

// let a=[]
// let duplicate=(...item)=>{
//     for(let i=0;i<item.length;i++){
//         if(item.indexOf(item[i])==i){
//             a.push(item[i])
//         }
//     }
//     return a
// }
// console.log(duplicate(1,3,4,4,3,2,2,6,7));


// 3. Create a program to reverse an array without using reverse() method.

// let a = [1, 2, 3, 4, 5, 6, 7]
// let b = []
// for ( let i = a.length; i>0; i--) {
//         b.push(i)
// }
// console.log(b)

// arrow function

// let a=[]
// let reverse=(...item)=>{
//     for(let i=item.length-1;i>=0;i--){  
//         a.push(item[i])
//     }
//     return a
// }
// console.log(reverse(1,2,3,4,56,7));


// 4. Write a program to find the sum and average of all numbers in an array.
// let a=[1,2,4,5,8,5,7,5,3]
// let sum=a.reduce((acc,curr)=>{
//     return acc+=curr
// },0)
// console.log(sum)
// console.log("Avg:",sum/a.length)

// for loop

// let a=[1,2,4,5,8,5,7,5,3]
// let b=0
// for(let i=0;i<a.length;i++){
//     b+=a[i]
// }
// console.log(b)
// console.log(b/a.length);

// arrow function

// let a=0
// let sum=(...item)=>{

//     for(let i=0;i<item.length;i++){
//         a+=item[i]
//     }  
//     console.log(a/item.length); 
//     return a 
// }
// console.log(sum(1,2,3,4,5,6));


// 5. Write a program to find the index of the first occurrence of a given element in an array.

// let a=[5,7,10,2,3,4,9,10,20,10];
// console.log(a.indexOf(10));



// arrow function
// let b=0
// let firstOccurrence=(...item)=>{
//     for(let i=0;i<item.length;i++){
//         b=item.indexOf(30)
//     }
//     return b
// }
// console.log(firstOccurrence(10,20,10,20,30,30,10));


// 6. Write a program that joins all elements of an array into a single string separated by commas.

// let arr=["my", "name", "is","sucharita"]
// let result=""
// for(i=0;i<arr.length;i++){
//     result=result + " "+ arr[i];
// }
// console.log(result);

// 7. Write a program to merge two arrays and remove duplicates.

// let a=[1,3,2,4,5,6,7]
// let b=[6,7,8,9,10]
// let merge=a.concat(b)
// console.log(merge);

// let c=merge.filter((item,index,arr)=>{
//     return arr.indexOf(item)==index
// })
// console.log(c);

// for loop

// let a=[1,3,2,4,5,6,7]
// let b=[6,7,8,9,10]
// let merge=a.concat(b)      // [ 1,  3, 2, 4, 5,   6,  7, 6, 7, 8, 9, 10]
// console.log(merge);
// let c=[]

// for(i=0;i<merge.length;i++){
//     if(merge.indexOf(merge[i])==i){
//         c.push(merge[i])
//     }
// }

// console.log(c)

// arrow function
// let a=[]
// let merge=(item1, item2) => {
//     let item = [...item1, ...item2]
//     for (let i = 0; i < item.length; i++) {
//         if (item.indexOf(item[i]) == i) {
//             a.push(item[i])
//         }
//     }
//     return a
// }
// console.log(merge([1,2,3,4,5,6],[1,2,3,4,55,10,10]));


// 8. Write a program to find all even numbers from an array using filter().
// let a=[1,2,3,4,5,5,6,7,8,10,11,14,12,13]
// let b=a.filter(items=>{
//     return (items%2==0)
// })
// console.log(b)

// for loop

// let a=[1,2,3,4,5,5,6,7,8,10,11,14,12,13]
// let b=[]
// for(i=0;i<a.length;i++){
//     if(a[i]%2==0){
//         b.push(a[i])
//     }
// }
// console.log(b);

// arrow function
// let a=[]
// let even=(...item)=>{
//     for(i=0;i<item.length;i++){
//         if(item[i]%2==0){
//             a.push(item[i])
//         }
//     }
//     return a
// }
// console.log(even(1,2,3,4,5,6,7,8,10,11,12));





