// // #first code ////طباعة اول حرف كبير من كل كلمة بالسلسلة

// function convertToTitleCase(str) {
//     return str
//         .toLowerCase()
//         .split(' ')
//         .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//         .join(' ');
// }

// console.log(convertToTitleCase("hello world"));
// // -----------------------------------------------------------------------

// // #secund code // // طباعة نجوم بحسب العدد يلي دخلته

// function generateStarRating(number) {
//     return "*".repeat(number)
// }
// console.log(generateStarRating(3))
// // -----------------------------------------------------------------------

// // #third code // // طبعاة كلمة معينة عندالبدء بحرف معين
// export function identifyStructure(word) {
//     if (word.charAt(0) === "c") {
//         return "Salactite ";
//     } else if (word.charAt(0) === "f") {
//         return "Stalagmite ";
//     } else {
//         return "Neither ";
//     }
// }
// console.log(identifyStructure("fidra"))
// //-----------------------------------------------------------------------

// //#Fourth code // // حل المعادلة عند تدخيل قيمة افتراضية ل n
// function calculateFermatNumber(n) {

//     return Math.pow(2, Math.pow(2, n)) + 1;
// }
// console.log(calculateFermatNumber(1))
// //-----------------------------------------------------------------------

//  // #Fifth
// function countFruits(fruits) {
//     let total = 0
//     for (let i = 0; i < fruits.length; i++) {
//         total += fruits[i]
//     }
//     return total
// }
// console.log(countFruits([4, 2, 1, 6]))
//  //-----------------------------------------------------------------------


//  // #Sixth
// function stringMatchByLetters(str1, str2) {
//     if (str1.charAt(0) === str2.charAt(0)) {
//         return "Match";
//     } else {
//         return "Not Match";
//     }
// }
// console.log(stringMatchByLetters("Ahmad", "Abeer"));
//  //-----------------------------------------------------------------------