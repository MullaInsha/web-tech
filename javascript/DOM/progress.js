let head=document.querySelector("h1");
head.style.color="red";
head.style="color:orange;text-decoration:underline;font-style:italic";

// let size=1;
// btn.addEventListener("click",()=>{
//     size++;
//     head.style.fontSize=`${size}rem`
// })

let child=document.querySelector("#child");
let btn=document.querySelector("button")

let width=0;
btn.addEventListener("click",()=>{
let itern=setInterval(()=>{
    if(width<100){
    width=width+1;
    child.style.width=`${width}%`
    }
    if(width>=100){
        clearInterval(itern)
        var x=width;
    } 
    setInterval(()=>{
if(x>=0 && x<=100){
    x--;
    child.style.width=`${x}%`

}
    },100)
},20)
})