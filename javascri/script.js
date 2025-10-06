console.log("hello world");

var d = 200000;
let a = "abebe";
const b = 10;

console.log(d / b);
d = "dog";
console.log(d);
var x = 3;
var y = 4;
console.log(x > y);
let num1 = 5;
let num2 = 4;
result1 = num1 * num2;
console.log(num1 + num2);
console.log(result1);

let first_name = "hawa";
let last_name = "ebrahim";
full_name = first_name + " " + last_name;
console.log(full_name);
num1 == num2;
console.log(num1 == num2);

let aa = 5;
let bb = 5;
let cc = "5";
console.log(aa == bb);
console.log(aa === bb);
console.log(aa != cc);

console.log(1 == 1 || 2 == 3);
console.log(!true);

var myFirstArray = [90, "hawa", "ebrahim", 180];
console.log(myFirstArray);
console.log(myFirstArray[2]);
console.log(myFirstArray[0] + myFirstArray[3]);

function abebe() {
  console.log("hello abe");
  var num1 = 90;
  var num2 = 60;
  console.log(num1 + num2);
}
abebe();

function kebede(x) {
  console.log("hi keba");
  console.log(x);
}
kebede(9);

function adder(x, y) {
  var c;
  c = x + y;
  return c;
}
var added = adder(8, 9);
console.log(added);

function average(x, y) {
  var av;
  av = adder(x, y) / 2;
  return av;
}
var k = average(90, 75);
console.log(k);

// //variable scope
console.log(a);

function scopeexample() {
  let t;
  const y = 9;
  var o;
  t = 90;
  o = 50;

  console.log(a);
  {
    console.log(t);
    let u = "abebe";
    var q = "ermi";

    console.log(u);
  }
  console.log(q);
}

console.log(a);

scopeexample();

var pass = 50;
var score = 75;

if (1 == 1) {
  console.log("hear");
}
if (score >= pass) {
  console.log("passed");
}
if (score < pass) {
  console.log("faild");
}

function checkifpassed(pass, score, name) {
  if (score >= pass) {
    console.log(name + ":passed");
  }
  if (score < pass) {
    console.log(name + ":failed");
  }
}
checkifpassed(50, 49, "abebe");
checkifpassed(50, 89, "kebede");

var pass = 50;
var score = 92;

if (score >= pass) {
  console.log("passed");
} else {
  console.log("faild");
}
var pass = 50;
var score = 2;
let result = score >= pass ? "hey you passed" : "you";

var greeting = "";
var timeofday;
timeofday = "morning";

switch (timeofday) {
  case "morning":
    greeting = "good morning";
    break;
  case "afternoon":
    greeting = "good afternoon";
    break;
  case "evening":
    greeting = "evening";
    break;

  default:
    greeting = " hi there";
    break;
}
console.log(greeting);
