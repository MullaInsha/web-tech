let button=document.querySelector("button")
let head1=document.querySelector("h1")

//click,dbclick,mouseover,mouseout,keypress,keydown(1st chr will not display and copy paste will not work),keyup(copy paste will not work)
// head1.innerText="i am outside function"
// button.addEventListener("click",()=>{
// console.log("hello");
// })
// head1.addEventListener("click",()=>{
// head1.innerText="i am inside function"
    
// })

let h2=document.querySelector("h2");
let input=document.querySelector("input")


// button.addEventListener("click",()=>{
// //console.log(input.value);
// h2.innerHTML=input.value
// })


input.addEventListener("input",()=>{
 h2.innerHTML=input.value
})