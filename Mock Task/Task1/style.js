// let h1=document.querySelectorAll("h1")[0];
// let h1B=document.querySelectorAll("h1")[1];
// let btn1=document.querySelectorAll("button")[0];
// let para=document.querySelector("p");




//    btn1.addEventListener("click",()=>{
//        let countA=Math.floor(Math.random() * 5) + 1;
//        h1.innerText=countA+1;

//        let countB=Math.floor(Math.random() * 5) + 1;
//        h1B.innerText=countB+1;

//        if (countA > countB) {
//                 para.innerText = "Player Won";
//             } else if (countA < countB) {
//                 para.innerText = "Computer Won";
//             } else {
//                 para.innerText = "Match is Draw";
//             }
        
        
//     })

   

// //    btn2.addEventListener("click",()=>{
// //         countA=countA+3;
// //         h1.innerText=countA;
        
        
// //     })

   

// //    btn3.addEventListener("click",()=>{
// //         countA=countA+5;
// //         h1.innerText=countA;
        
        
// //     })


// // let countB=0;
// // btn1B.addEventListener("click",()=>{
// //     countB=countB+2;
// //     h1B.innerText=countB;
    
    
// // })
// // btn2B.addEventListener("click",()=>{
// //     countB=countB+3;
// //     h1B.innerText=countB;
    
    
// // })



// // btn3B.addEventListener("click",()=>{
// //     countB=countB+5;
// //     h1B.innerText=countB;
    
    
    
// // })
// // btn4.addEventListener("click", () => {
// //     if (countA > countB) {
// //         para.innerText = "Team A Won";
// //     } else if (countA < countB) {
// //         para.innerText = "Team B Won";
// //     } else {
// //         para.innerText = "Match is Draw";
// //     }
// // });



let h1 = document.querySelectorAll("h1")[0];
let h1B = document.querySelectorAll("h1")[1];
let btn1 = document.querySelectorAll("button")[0];
let para = document.querySelector("p");

btn1.addEventListener("click", () => {
  
    let countA = Math.ceil(Math.random() * 5) + 1;
   
        h1.innerText = countA;
   
  

    let countB = Math.ceil(Math.random() * 5) + 1;
    h1B.innerText = countB;

    if (countA > countB) {
        para.innerText = "Player Won";
    } else if (countA < countB) {
        para.innerText = "Computer Won";
    } else {
        para.innerText = "Match is Draw";
    }
});




