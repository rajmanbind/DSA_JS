
// "use strict"
console.log("Hare Krishna");
// 1. Count Frequency of each characters

// let str = "My name is Rajman Bind, I have around 2.4 years of experience";
// function countChar(str) {
//   const obj = {};

//   for (let char of str) {
//     if (char === " " || char === "," || char === "." || /\d/.test(char)) {
//       continue;
//     }

//     obj[char] = (obj[char] || 0) + 1;
//   }

//   return obj;
// }

// console.log(countChar(str))

// // 2. First non repeated char

// // example: abbcddffe -> c
// function firstNonRepeatedChar(str) {
//   const freq = {};

//   // First loop: count frequency
//   for (let i = 0; i < str.length; i++) {
//     // const char = str[i];
//     // if (freq[char]) {
//     //   freq[char]++;
//     // } else {
//     //   freq[char] = 1;
//     // }

//      freq[str[i]] = (freq[str[i]] || 0) + 1;
//   }

//   // Second loop: find first non-repeated
//   for (let i = 0; i < str.length; i++) {
//     if (freq[str[i]] === 1) {
//       return str[i];
//     }
//   }

//   return null;
// }

// console.log(firstNonRepeatedChar("abbcddffe")); // c


// // 3.  Show Marks

// function showMarks(marks){
//   if (typeof marks !== "number") {
//         console.log("Invalid Marks");
//         return;
//     }
//     const message = marks ?? "No Marks Provided";
//     console.log(`Grade: ${message}`)

// }

// showMarks(90)
// showMarks(0)
// showMarks()
// showMarks(null)
// showMarks(undefined)
// showMarks("rajman")
// showMarks(40)



// // 4.  
// const str = "ThE Happiest place on earth";

// function countVowels(str) {
//   let count = 0;
//   const lower = str.toLowerCase();

//   for (let i = 0; i < lower.length; i++) {
//     const ch = lower[i];
//     if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
//       count++;
//     }
//   }

//   return count;
// }

// // console.log(countVowels("ThE Happiest place on earth"));

// function countVowels(str) {
//   let count = 0;
//   const vowels = new Set(['a', 'e', 'i', 'o', 'u']);

//   for (let char of str.toLowerCase()) {
//     if (vowels.has(char)) {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countVowels(str))


// 5. 


// function fun(a,b){
//     a=4
//     b=4
//     return arguments[0]+arguments[1];
// }
// console.log(fun(1,3))


// 6. 

// function show (){
//     {(function(){

//         var a = 10;
//         var b = 20;
//     })()
//     }
//     console.log(`A:${a}, B:${b}`)
// }
// show()

// 7. 

// function interviewTips(){
//     return z=1,[],{};

// }
// console.log(interviewTips())

// 8. Map() vs Filter()

// | Feature       | map()                     | filter()                             |
// | ------------- | ------------------------- | ------------------------------------ |
// | Purpose       | Transform data            | Select data                          |
// | Output length | Same as original          | ≤ original                           |
// | Return value  | Whatever callback returns | Only elements where callback is true |
// | Use case      | Modify each item          | Remove unwanted items                |

// const arr = [1,2,3,4];

// console.log(arr.map((a,i)=>a<2))
// console.log(arr.filter((a,i)=>a<0))

// // 9.
// const fruits = ["apple","banana","apple","orange","banana","apple"]


// // ans {apple:3, banana: 2, orange; 1}

// const countFrouits = (fruits)=>{
// let fruit={};
// for(let f of fruits){
//     // fruit[f]=(fruit[f]||0)+1

//     if(fruit[f]){
//         fruit[f]++
//     }
//     else{
        
//         fruit[f]=1
//     }
// }
// return fruit;
// }
// console.log(countFrouits(fruits))

// 10. json.stringy and json.prase 
const user = {
    name: "Rajman Bind",
    age:26,
    email:"test@gmail.com",
    company: "Self Employed"
}

console.log(JSON.stringify(user))
console.log(user)