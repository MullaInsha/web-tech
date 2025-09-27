let h1=document.querySelectorAll("h1")[1];
let start=document.querySelectorAll("button")[0];
let stopp=document.querySelectorAll("button")[1];
let restart=document.querySelectorAll("button")[2];

let count=0;

start.addEventListener("click",()=>{
   let a= setInterval(() => {
        h1.innerText=++count;
    }, 1000);
    stopp.addEventListener("click",()=>{
        clearInterval(a);
        })
})


restart.addEventListener("click",()=>{
    count=0;
    h1.innerText=0;
})
