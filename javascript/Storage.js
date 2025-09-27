// let obj ={
//     name:"shoe",
//     price:1800,

// };
// let arr =[1,2,3];

// console.log(arr.toString());
// let strObj = obj.toString();
// let jsonobj = JSON.stringify(obj);
// console.log(obj,jsonobj);
// let jsonArr = JSON.stringify(arr);
// console.log(jsonArr);

// let obj2 = `{"name":"shirt","price":"1200"}`;
// let JsonObj2 = JSON.parse(obj2);

// console.log(JsonObj2);

//************************local storage************************************* */
// setiteam//they accept 2 data/

// localStorage.setItem("name","web tech");
// let  arr =[1,2,3,4];
// let jsonArr =JSON.stringify(arr);
// localStorage.setItem("arr",arr);
// localStorage.setItem("arr2",jsonArr);
// let obj={
//     product:"tshirt",
//     price:200
// };
// let jsonObj = JSON.stringify(obj);
// localStorage.setItem("obje",obj);
// localStorage.setItem("obj",jsonObj);

// let dataFromStorage = localStorage. getItem("name");//only one value accpet,only key
// console.log(dataFromStorage);
// let arraFromStorage = localStorage.getItem("arr2");
// let convertedArray=JSON.parse(arraFromStorage);
// console.log(arraFromStorage);
// console.log(convertedArray);
// console.log(localStorage.key("a","b"));//obj
// console.log(localStorage.length);

//----------Session Storage-------------

let s="I am string";
let obj={
    product:"Ac",
    price:2000
}
let arr=[1,2,3,4,5];
sessionStorage.setItem("str",s);
sessionStorage.setItem("obj",obj);
sessionStorage.setItem("obj1",JSON.stringify(obj));
sessionStorage.setItem("arr",arr);
sessionStorage.setItem("arr1",JSON.stringify(arr));

let objectFromStorage=sessionStorage.getItem("obj1")
console.log(objectFromStorage);
let convertedObject=JSON.parse(objectFromStorage)
console.log(convertedObject);

console.log(JSON.parse(sessionStorage.getItem("arr1")));
sessionStorage.removeItem("arr");
console.log(sessionStorage.key(1));



