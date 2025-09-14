// var xyz = [ [],[] , [], ];

var matrix = [
    [0,1,2,3],
    [1,0,1,2],
    [2,1,0,1]
];



for (var i=0 ; i < matrix.length; i++) {
    console.log(matrix[i]);
}

// counting 1 to 10

for (var abc =1 ; abc <= 10 ; abc++) {
    document.write(abc,"<br>");
}

 

var tableNumber = +prompt ("enter the table number");
var  range = +prompt ("enter the range");

for (var r=1; r <= range; r++  ) {
    document.write(tableNumber,"*", r, "=" , tableNumber * r ,"<br>");
}

var fruits = ["mango", "apple", "banana", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}


// answer 6 question

for (var z =1;z <= 10 ;z++) {
    document.write(z,);
}
// reverse counting
document.write("<br>")
for (var z =10;z >=1  ;z--) {
    document.write(z,);
}
// even counting
document.write("<br>")
for (var y =2; y <=20; y+=2){
    document.write(y,",")
}
// odd counting.
document.write("<br>")
for (var x=1; x <=21; x+=2) {
    document.write(x,",")
}
// sereis vise
document.write("<br>")
for (var y =2; y <=20; y+=2){
    document.write(y,"k",",")
}


let items = ["cake", "apple pie", "cookie", "chips", "patties"];
var lowervl= items.tolowerCase=[];

let searchItem = prompt("Enter item you want to search:");

if (items.includes(searchItem)) {
    let index = items.indexOf(searchItem);
    alert(searchItem + " is available at index " + index + " in our bakery");
} else {
    alert(searchItem + "is not availabe " + "in our bakery" )
}

// largest num
var a =[24,53,78,92,10];
var largest =a [0];

for(var i =1;i < a.length;i++) {
 if (a[i]>largest){
    largest=a [i]
 };
}
document.write("the largest num is",largest)
document.write("<br>")

var a =[24,53,20,92,10];
var smallest =a [0];

for(var i =1;i < a.length;i++) {
 if (a[i]<smallest){
    smallest=a [i];
 };
}
document.write("the smallest num is",smallest)
document.write("<br>")


for (var abc=5;abc <=100; abc+=5) {
   document.write(abc,",")
}



// chapter 21 start

var userName1st= prompt ("what is your first name");
var  lastname = prompt("apna last naam likho");

console.log("hello" , userName1st,lastname);


var favorite_mbl =prompt("what is your favorite mobile");

document.write(favorite_mbl," ","this is my favorite phone" ,"<br>")
document.write("length of string"," ",favorite_mbl.length)
