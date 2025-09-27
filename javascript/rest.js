//-----------spread----------//object to property//assignment ie right sde means spread opeartor
// let obj={
//     name:"insha",
//     color:"blue"
// }
// let obj2={
//     //obj
//     ...obj,
//     age:22
// }
// let obj3={...obj,...obj2};
// console.log("check");
// console.log(obj3);
// //console.log(obj2);
// console.log(obj2);
// let s="iamfrompadgha"
// console.log(s);
// console.log(...s);

// let a=[1,9,8,7,6];
// let b=[a]
// //let b=[...a];
// console.log(b);


// function abc(x,y,z,a,b){
//     console.log(x,y,z,a,b);
// }
// //abc(a);
// abc(...a);
// abc(...s)

// let arr4=[440,550];
// let arr5=[302,290];
// let arr6=[...arr4,...arr5];
// console.log(arr6);
//--------------rest operater-----------------//property to object//in declaration ie left hand side means rest operator
let obj={
    a:100,
    b:200,
    c:300,
    d:400,
    e:500
}
let arr=[10,20,30,40];
let [x,y,...z]=arr;
console.log(x,y,z);
let{a,b,c,...r}=obj;
console.log(a,b,c,r);

function abc(...x){
    console.log(x);
}
abc(10,20,30)