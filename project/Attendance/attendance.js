let h1=document.querySelector("h1");
let button1=document.querySelectorAll("button")[0];
let button2=document.querySelectorAll("button")[1];
let para=document.querySelectorAll("p")[0];
console.log(h1,button1,button2,para);
let final=0;

let count=0;
button1.addEventListener("click",()=>{
h1.innerText=++count;
})

button2.addEventListener("click",()=>{

    final=count;
   para.innerHTML+=` ${final}`;
   count=0;
    h1.innerText=0;
    })

