let h1=document.querySelectorAll("h1")[0];
let h1B=document.querySelectorAll("h1")[1];



let btn1=document.querySelectorAll(".btn2")[0]
let btn1B=document.querySelectorAll(".btn2")[1]

let btn2=document.querySelectorAll(".btn3")[0];
let btn2B=document.querySelectorAll(".btn3")[1];

let btn3=document.querySelectorAll(".btn5")[0];
let btn3B=document.querySelectorAll(".btn5")[1];

let btn4=document.querySelectorAll("button")[6];
let para=document.querySelector("p");


let countA=0;

   btn1.addEventListener("click",()=>{
        countA=countA+2;
        h1.innerText=countA;
        
        
    })

   

   btn2.addEventListener("click",()=>{
        countA=countA+3;
        h1.innerText=countA;
        
        
    })

   

   btn3.addEventListener("click",()=>{
        countA=countA+5;
        h1.innerText=countA;
        
        
    })


let countB=0;
btn1B.addEventListener("click",()=>{
    countB=countB+2;
    h1B.innerText=countB;
    
    
})
btn2B.addEventListener("click",()=>{
    countB=countB+3;
    h1B.innerText=countB;
    
    
})



btn3B.addEventListener("click",()=>{
    countB=countB+5;
    h1B.innerText=countB;
    
    
    
})
btn4.addEventListener("click", () => {
    if (countA > countB) {
        para.innerText = "Team A Won";
    } else if (countA < countB) {
        para.innerText = "Team B Won";
    } else {
        para.innerText = "Match is Draw";
    }
});







