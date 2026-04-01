//(26.03.2026)
//#1
/** 
let yearofBirth = 2005;
let currentyear = 2026;

let age = currentyear - yearofBirth;

console.log("អ្នកមានអាយុ៖​ " + age + " ឆ្នាំហើយ");

if (age >= 18){
    console.log("អ្នកគឺជាមនុស្សពេញវ័យហើយ");
}else{
    console.log("អ្នកគឺជាមនុស្សក្មេងហើយ");
}
**/

//#2
let yearOfBirth = prompt("តើអ្នកកើតឆ្នាំណា?");
let currentYear = 2026;
let age = currentYear - yearOfBirth; // បន្ទាត់នេះសំខាន់ណាស់
console.log("លទ្ធផល៖ អ្នកមានអាយុ " + age + " ឆ្នាំ");
alert("អ្នកមានអាយុ៖ " + age + " ឆ្នាំហើយ");

let display = document.getElementById("title");
display.innerHTML = "សួស្តី! អ្នកអាយុ " + age + " ឆ្នាំហើយ";
display.style.color = "blue";
