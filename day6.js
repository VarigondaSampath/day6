// DOM
/*
let store = document.querySelectorAll(".item"); // for this prop we need to use the foreach keyword
store.forEach((items) => {
  console.log(items.textContent);
});

// to select the text
let store2 = document.querySelectorAll("p");
console.log(store2);

//Task
let Task1 = document.getElementById("title1");
console.log(Task1.textContent);

let Task2 = document.querySelectorAll(".text");
console.log(Task2);

let storetask2 = Task2.forEach((taskfor) => {
  console.log(taskfor.textContent);
});

let store3 = document.querySelector("body");
console.log(store3);
console.log("+++");

console.log(store3.parentNode); // it will print all inside the tag
console.log("++");

console.log(store3.parentElement);

// it is used to find the child
console.log(store3.children);
console.log(store3.childNodes);

//it is used to find sid
console.log(
  store3.children[0].nextElementSibling.nextElementSibling.nextElementSibling
    .nextElementSibling.previousElementSibling,
);

let store3 = document.querySelector("body");
console.log(store3.firstElementChild);
console.log(store3.lastElementChild);

// let ptag = document.createElement("p");
// ptag.textContent = "This is created by the JS";
// store3.append(ptag);

let list = document.querySelector("ul");

let liitem = document.createElement("li");
liitem.textContent = "React Js";
list.append(liitem);

let liitem2 = document.createElement("li");
liitem2.textContent = "Node Js";
list.prepend(liitem2);

let iteamat2 = document.createElement("li");
iteamat2.textContent = "Mysql";
list.children[0].after(iteamat2);

// style

const h1 = document.querySelector("h1");
h1.style.color = "Blue";
h1.style.textAlign = "center";

const div = document.querySelector("div");
div.insertAdjacentHTML("beforebegin", "<p>this is the beforebegin</p>");

const p = document.createElement("h1");
p.textContent = "This is the h1 tag";
div.insertAdjacentElement("beforebegin", p); // here we need to pass the element

//prac

// Add List Items

let prac1 = document.querySelector(".list-it");

let prac2 = document.createElement("li");
prac2.textContent = "JavaScript";
prac1.append(prac2);

let prac3 = document.createElement("li");
prac3.textContent = "React";
prac1.prepend(prac3);

let prac4 = document.createElement("li");
prac4.textContent = "Node JS";
prac1.children[0].after(prac4);

let prac5 = document.createElement("li");
prac5.textContent = "My sql";
prac1.children[0].before(prac5);

const prac6 = document.querySelector(".Dom-prac");
prac6.style.color = "Red";
prac6.style.border = "5px Solid Black";
prac6.style.textAlign = "center";
prac6.style.borderRadius = "50px";
*/
//mouse event
// it will be internal and external
let h11 = document.querySelector(".h11");
h11.onclick = () => {
  // onclick is the dom pro
  console.log("Clicked");
  h11.style.color = "Red";
};
