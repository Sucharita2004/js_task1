// 1. Write a program that sorts an array of numbers in ascending and descending order.

// let arr=[1,4,7,9,8,3,2,5]
// let temp;
// for(i=0;i<arr.length;i++){
//     for(j=i+1;j<arr.length;j++){
//         if(arr[i]>arr[j]){
//             temp=arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//     }
// }
// console.log(arr);



// let arr=[1,4,7,9,8,3,2,5]
// let temp;
// for(i=0;i<arr.length;i++){
//     for(j=i+1;j<arr.length;j++){
//         if(arr[i]<arr[j]){
//             temp=arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//     }
// }
// console.log(arr);


// 2. Write a program to count how many times each element appears in an array. 

// let arr = [1, 1, 2, 3, 4, 5, 6, 7, 7, 7, 7, 3, 3, 9];
// let result=arr.reduce((acc,cur)=>{
//     acc[cur]=(acc[cur]||0)+1
//     return acc;
// },{})
// console.log(result);


// 3. Write a program to flatten a nested array (e.g., [1, [2, [3]]] → [1,2,3]).
// let a=[1, [2, [3,]]]
// console.log(a.flat(2));


// 4. Write a program to rotate an array by k positions to the right.

// 5. Write a program that finds the intersection of two arrays.  
// let arr1=[1,2,3,4,5]
// let arr2=[3,4,5,6,7,8]
// let result=[]
// for(i=0;i<arr1.length;i++){
//     if(arr2.includes(arr1[i])){
//         result.push(arr1[i])
//     }
// }
// console.log(result);

// 6. Write a program to split an array into chunks of size n.
// 7. Write a program that squares each element of an array using map().

//  let arr=[1,2,3,4,5,6,7]
//  let result=arr.map((item)=>{
//     return item**2;
//  })
//  console.log(result);


// 8. Write a program to check if all elements in an array are unique. 
// let a=[1,2,3,3,4,5,6,6]
// for(let i=0;i<a.length;i++){
//    for(let j=i+1;j<a.length;j++){
//       if(a[i]==a[j]){
//          return ("unique array",a[i])
//       }
//    }
// }
// console.log(a[i]);


