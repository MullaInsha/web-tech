let input=document.querySelector("input");
let p=document.querySelector("p");
input.addEventListener("keyup",()=>{
    let a=input.value;
    let b="";
    for(let i=0;i<a.length;i++){
        b=a[i]+b;
       
    }
    p.innerText=b;
})