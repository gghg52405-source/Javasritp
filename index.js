//===============================================================================================
//(26.03.2026)
//#1
/*
console.log("Hello, World!");        
console.log("Welcome to JavaScript programming.");
console.log("This is a simple JavaScript code snippet.");
console.log("my name is ramorng");
console.log("I am learning JavaScript.");
console.log("JavaScript is a versatile programming language.");
console.log("It can be used for web development, server-side programming, and more.");
console.log("I am excited to continue learning JavaScript!");
*/
//===========================================================================================
//=================================================================================================================================

//(28.03.2026)
//#2
/*
let name = "ramorn";
let age = prompt("តើអ្នកមានអាយុប៉ុន្មានឆ្នាំ?"); // បន្ទាត់នេះសំខាន់ណាស់
let isstudent = true;

console.log ("My name is " + name + "I am " + age + " years old");
if (isstudent === true && age <= 30){
    console.log("I am a student.");
}else{
    console.log("I am not a student.");
}
alert("My name is " + name + "I am " + age + " years old"); */

//==============================================================================================================================
//==============================================================================================================================

/*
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
display1.style.color = "red";*/

//=======================================================================================================================================
//=======================================================================================================================================

//(01/04/2026)
//#1
/*
let score = 70;
if (score >= 80 && score < 90){
    console.log("អ្នកទទួលបាននិទ្ទេស​ B");
}else{
    console.log("អ្នកមិនស្ថិតក្នុងចន្លោះនិទ្ទេស B ទេ");
}

//#2

let username = "admin";
let password = "123";

if (username === "admin" && password === "123"){
    console.log("ការចូលប្រើប្រាស់បានបរាជ័យ!");
}else{
    console.log("Username ឬ Password របស់អ្នកមិនត្រឹមត្រូវទេ");
}

//#3

let age = 20;
let hasTicket = true;

if (age >= 18 && hasTicket === true){
    console.log("សូមអញ្ចើញចូលរួមទស្សនា!");
}else{
    console.log("អ្នកមិនអាចចូលបានទេ (មិនទាន់ដល់អាយុ​ ឬ ខ្វះសំបុត្រ");
}
*/

function checkRegistration(){
    let user = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("message");

    if (user !== "" && email !== ""){
        msg.innerHTML = "ស្វាគមន៏" + user + "! ចុះឈ្មោះជោគជ័យ។";
        msg.style.color = "green";

        document.getElementById("username").value = "";
        document.getElementById("email").value = "";

    }else{
        msg.innerHTML = "សូមបំពេញព័ត៌មានឱ្យបានគ្រប់គ្រាន់";
        msg.style.color = "red";
    }
}


