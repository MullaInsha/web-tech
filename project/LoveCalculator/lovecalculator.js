let form =document.querySelector("form");
let yname=document.querySelectorAll("input")[0];
let pname=document.querySelectorAll("input")[1];
let para =document.querySelector("p");


form.addEventListener("submit",(e)=>{
e.preventDefault();
let random =Math.ceil(Math.random()*100);
console.log(random);
para.innerHTML=`${yname.value}and ${pname.value} love percentage is ${random}`;
})
