// let head=document.querySelector("h1");
// console.log(head.classList);

// head.classList.add("xyz")
// console.log(head);

// head.classList.remove("xyz")
// console.log(head.classList.contains("xyz"));

// head.classList.replace("abc","mno");//2 arguments
// console.log(head);


// head.addEventListener("click",()=>{
//     head.classList.toggle("def");
//     console.log(head);

// })

let input=document.querySelector("input");
let slash=document.querySelectorAll("i")[0]
let slash1=document.querySelectorAll("i")[1]
console.log(input,slash,slash1);
slash.addEventListener("click",()=>{
    input.type="text";
    slash.classList.toggle("first")
    slash1.classList.toggle("first")

})
slash1.addEventListener("click",()=>{
    input.type="password";
    slash1.classList.toggle("first")
    slash.classList.toggle("first")


})