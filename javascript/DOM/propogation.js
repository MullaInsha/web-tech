// let div=document.querySelector("div");
// let button=document.querySelector("button");
// let body=document.querySelector("body")


// div.addEventListener("click",()=>{
// console.log("I am from div");
// div.style.background="green";

// })
// button.addEventListener("click",(e)=>{
//     console.log("I am from button");
//     button.style.background="red";
//     console.log(e);
//     e.stopPropagation();

// })
// body.addEventListener("click",()=>{
//     console.log("I am from body");
//     body.style.background="blue";


// })

let nav=document.querySelector("nav");
let list=document.querySelectorAll("li")[1];
let p=document.querySelector("p")

// console.log(list);
// list.addEventListener("click",(e)=>{
//     p.classList.toggle("tick")
//     e.stopPropagation();
    
// })
// nav.addEventListener("click",()=>{
//     nav.classList.toggle("col")
// })

nav.addEventListener("click",(e)=>{
    console.log("i am from parent");
    e.stopPropagation();

},true)
list.addEventListener("click",(e)=>{
console.log("i am from child");
e.stopPropagation();
    
},true)