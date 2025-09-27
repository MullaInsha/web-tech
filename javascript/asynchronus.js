//---------------time function-------------
// setTimeout(()=>{console.log("hi");},2000)
// setInterval(function (){
//     console.log("hello");
// },3000)

//---call back hell------
// setTimeout(()=>{console.log("I am going to lunch");
//     setTimeout(()=>{
//         console.log("I will order biryani");
//         setTimeout(()=>{
//             console.log("Birayni came");
//             setTimeout(()=>{
//                 console.log("paid bill");
//             },1000)
//         },5000)
//     },2000)
// },1000)


//promises
//promise will accept 1 argument that is call back fun
//this call back fun accept  2 arguments this are also call back functions
//creating promise is a synchronize
//handling promise is a asynchromise
// let pro=new Promise((res,rej)=>{
//     let a=5;
//     if(a){
//         //console.log("happy");//pending stage
//        res("Sucess");
//     }
//     else{
//         rej("Failure");
//     }
// });
// //when we create promise it is in pending statge
// //when we invoke res that time is in fulfilled
// //when we invoke rej it is in rejected stage
// console.log(pro);
// //to handle res()/to handle positive response use then() method
// //to handle rej()/to handle negetive response use .catch() method
// //to pass var is a not maindatory but if you pass then compulsary to have var for get 
// pro.then((e)=>{
//     console.log("helloooooooooooooo",e);
// }).catch((e)=>{
//     console.log("bye bye",e);
// })

// let propose=new Promise((acc,rej)=>{//pending stage
//     console.log("will you marry me...?");

//     let decision=Math.round(Math.random());
//     console.log(decision);
//     if(decision)//
//     {
//         acc("rose");//fulfiled
//     }
//     else
//     {
//         rej("slap");//rejected
//     }
// });
// //to handle promises
//both are higher order function
// //then() for +ve
// //catch() for -ve
// propose
// .then((e)=>{
//     console.log(`get the ${e}`);
// })
// .catch((e)=>{
//     console.log(`i will ${e} you`);
// });

//how to fetch data from server

// let dataFromServer=fetch("https://www.shoppersstack.com/shopping/products/alpha");
// console.log(dataFromServer);

// //handleing promise
// //values in the from of object so we declre 1 argument that means e
// dataFromServer.then((e)=>{
//     console.log(e);
//     let converterData=e.json();
//     //json () is convert data into js format and it will not convert all the data
//     //this converted data is aslo promise
//     //so we have to handle it
//     console.log(converterData);
//     converterData.then((data)=>{
//         console.log("data");
//     }).catch((error)=>{
//         console.log("error");
//     });
// }).catch((e)=>{
//     console.log(e);
// });

//2nd way to handle promise
//to use asynchrinus fun write 1 kerword async
async function muthu(){
    try{
        let dataFromServer= await fetch("https://www.shoppersstack.com/shopping/products/alpha");
        let converterData= await dataFromServer.json();
        console.log(dataFromServer);
        console.log(converterData);
    }
    catch(e){
        console.log(e);
    }
  
}
muthu();
console.log("insha");