//(26.03.2026)
//#1

console.log("Hello, World!");        
console.log("Welcome to JavaScript programming.");
console.log("This is a simple JavaScript code snippet.");
console.log("my name is ramorng");
console.log("I am learning JavaScript.");
console.log("JavaScript is a versatile programming language.");
console.log("It can be used for web development, server-side programming, and more.");
console.log("I am excited to continue learning JavaScript!");


//(28.03.2026)
//#2
let name = "ramorn";
let age = prompt("តើអ្នកមានអាយុប៉ុន្មានឆ្នាំ?"); // បន្ទាត់នេះសំខាន់ណាស់
let isstudent = true;

console.log ("My name is " + name + "I am " + age + " years old");
if (isstudent === true && age <= 30){
    console.log("I am a student.");
}else{
    console.log("I am not a student.");
}
alert("My name is " + name + "I am " + age + " years old");

//(30.03.2026)
//#1

let display = document.getElementById("title");
display.innerHTML = "Hello, welcome to javascript programming! My name is " + name + " and I am " + age + " years old.";
display.style.color = "green";

//#2

let score = 85;
let result = "";

if  (score >= 90) {
    result = "Exellent";
}else if (score >= 80) {
    result = "Good";
}else if (score >= 70) {
    result = "Fair";
}else if (score >= 60) {
    result = "Pass";
}else{
    result = "Fail";
}

console.log("This is your score: " + score + " and your result is: " + result );

let display1 = document.getElementById("score");
display1.innerHTML = "This is your score: " + score + " and your result is: " + result;
display1.style.color = "red";

