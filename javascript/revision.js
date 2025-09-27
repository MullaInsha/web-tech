// //----------------------------numbers---------------------------------------
// //properties
// console.log(Number.MAX_VALUE);
// console.log(Number.MIN_VALUE);
// console.log(Number.NEGATIVE_INFINITY);
// console.log(Number.POSITIVE_INFINITY);
// console.log(Number.MAX_SAFE_INTEGER);
// console.log(Number.MIN_SAFE_INTEGER);

// //functions
// let a=true;
// console.log(typeof a);
// console.log(isFinite(a));//t
// console.log(isNaN(a));//f
// console.log(isNaN('123'),
// isNaN('Hello'),
// isNaN('2005/12/12'));
// console.log(parseInt(a));//34
// console.log(parseFloat(a));//34.99
// console.log(Number("123"));


// //methods
// let b=99.34777;
// console.log(b.toFixed(3));//The toFixed() method in JavaScript is used to format a number with a specified number of decimal places
// console.log(b.toExponential()); 


// //parseFloat(),parseInt(),Number() ye sab method convert karte hai string ko number mai agar string kuch aaisi ho "123" nhi to NaN return karte hai


// //----------------------------------string-------------------------------
// let s='    In sha       ';
// //property
// console.log(s.length);

// //transform
// console.log(s.toLowerCase());
// console.log(s.toUpperCase());
// console.log(s.trim());

// //searching
// let m=`mulla`
// console.log(m.indexOf("l"));
// console.log(m.lastIndexOf("l"));
// console.log(m.startsWith("m"));
// console.log(m.endsWith("a"));
// console.log(m.includes("l"));

// //accessing
// let su="sufyan";
// console.log(su.substring(0));
// console.log(su.substring(1,2));
// console.log(su.substring(4,1));
// console.log(su.charAt(2));
// console.log(su[2]);
// console.log(su.slice(0,-1));

// //convert array
// let sam="samiha mulla sufuuan";
// console.log(sam.split("m"));

// //merge string
// console.log(su+sam);
// console.log(su.concat(sam));


// //----------boolean----------
// console.log(Boolean(true));
// console.log(Boolean(false));
// console.log(Boolean(0));
// console.log(Boolean(1));
// console.log(Boolean("sss"));


// //BigitInt
// console.log(33333333333333333333333333333333333330865433333333333333333);
// console.log(33333333333333333333333333333333333330865433333333333333333n);
// console.log(BigInt(657567893897745673572342657639749877777757576542323474687239));

// //-----------------------Object------------------
// let obj1={name:"insha"};
// console.log(obj1);
// function Details(name,age){
// this.name=name;
// this.age=age
// }


// Object.freeze(obj1);
// Object.seal(obj1)
// obj1.name="huzz";
// delete obj1.name
// console.log(obj1.name);
// let obj2=new Details("samiha",23)
// console.log(obj2.name);
// console.log(Object.isFrozen(obj1));
// console.log(Object.isSealed(obj1));

// let obj3={
// name:"ayesha",
// "age":30,
// class:10,
// 4:"class"
// }
// console.log(obj3.name,obj3["name"],obj3.age,obj3["age"],obj3[4]);
// delete obj3["name"]
// delete obj3.age
// console.log(obj3);

// console.log(Object.keys(obj3));
// console.log(Object.values(obj3));
// console.log(Object.entries(obj3));

// let obj4={
//     city:"bombay",
//     fun:function enj() {
//         console.log("hello");
//     }
// }
// let obj5={
//     class:12
// }
// console.log(Object.assign(obj4,obj5));
// let obj6={...obj5,...obj4}
// console.log(obj6);
// obj4.fun();

// let{city,fun}=obj4
// console.log(city);
// fun();

// //--------------------arrays-----------
// //ways to create arrays
// let arr1=[1,2,3,4,5];
// let arr2=new Array();
// let arr3=Array.from("insha");
// let arr4=Array.of("insha","sufyan","mulla");
// arr2[0]="orange"
// arr2[1]="banana"
// arr2.push("apple","mango")
// console.log(arr1,arr2,arr3,arr4);


// //method that modify array
// console.log(arr2.pop(),arr2.shift());
// arr2.push("pineapple")
// arr2.unshift("first")
// arr2.reverse()
// arr2.sort();
// console.log(arr2);

// let arra=[30,40,5,20,10,60]
// arra.sort();
// arra.sort((a,b) => {
//     return b-a;
// });
// console.log(arra);
// console.log(arra.splice(1,2));
// console.log(arra.splice(1,2,"add","remove"));
// console.log(arra);
// //method that does not modify array
// arr2.forEach((element,i,arr2) => {
//     console.log(element,i,arr2);
 
// });

// let map=arr2.map(e=>{
//     return(e+21)
// })
// console.log(map);

// let f=arr2.filter(e=>{
//     if(e.includes("a")){
//         return e;
//     }
   
// })
// console.log(f);

// let fin=arr2.find(e=>{
//     if(e.includes("a")){
//         return e;
//     }
   
// })
// console.log(fin);

// let arra2=[30,40,5,20,10,60,5]
// let red=arra2.reduceRight((acc,e,i,a)=>{
//     return acc;
// })
// console.log(red);

// //similar to string
// console.log(arra2.indexOf(5));
// console.log(arra2.lastIndexOf(5));
// console.log(arra2.concat(arr2));
// console.log(arra2.includes(60));
// console.log(arra2.length);


// //boolean methods
// console.log(arra2.some(e=>{
//     return e>50;
// }))
// console.log(arra2.every(e=>{
//     return e>50;
// }))

// //convert to string
// console.log(arr2.toString());
// console.log(arr2.join("$"));


// //-----------------functions-----------
// function abc(){
//     console.log("asws");
//     return 10;
// }
// console.log(abc());

// var fub=function(){
//     console.log("by");
//     return 20
// }
// let fu=fub()
// console.log(fu);


// let g=(function(){
//     console.log("IIFE");
//     return 50;
// })();
// console.log(g);


// let abb=e=>{console.log("kite")
//     return 300;};
// console.log(abb());


// function iner(){
//     console.log("inner");
//     return 100;
// }

// function higher(){
  
//     return iner();
//     }
//     console.log(higher())
// // function higher(iner){
// //   let a= iner;
// // return a;
// // }
// // console.log(higher(iner()))

// function outer() {
//     let a1=50;
//     var b1=10;
//   console.log("outer executed");
//     function inner(){      
//         console.log(a1,b1);
//         console.log("inner outer");
//         return "innerreturning"
//     }
 
//     return inner;
// }
// let closure=outer();
// console.log(closure());


// console.log("starting");
// function* gen(){
//     console.log("1");
//     yield 24 
//     console.log("2");
    
//    yield 39
//     console.log("genrrator function");
    
// }
// let x=gen()
// x.next();
// x.next();
// x.next();
// console.log(gen());


// //--------------------------call,blind,apply-------------
// function Test(name,age){
// this.name=name;
// this.age=age;
// }
// let obj7=new Test("insha",22);
// let obj8=new Test("samiha",23);
// let obj9=new Test("huzaifa",18);

// function displaay(mood){
//     console.log(this.name,this.age,mood);
// }
// // displaay.call(obj7,"sab")
// // displaay.call(obj8,"good")


// displaay.apply(obj7,["sab"])
// let ftu=displaay.bind(obj7,"sab");
// ftu();
// //console.log(ftu);



// let obj11={
//     name:"ibrahim",
//     age:44
// }
// let obj12={
//     name:"madiha",
//     age:18

// }
// function get(gender) {
//     console.log(this.name,this.age,gender);
// }
// get.call(obj11,"boy");
// let girl=get.bind(obj12,"girl");
// girl();


// get.apply(obj2,["girl"])


// //===============webstorage===========
// localStorage.setItem("number",1);
// let obj128={
//     name:"madiha",
//     age:18

// }
// let ops=[24,35,233]
// localStorage.setItem("obj",JSON.stringify(obj128));
// localStorage.setItem("s","insha");
// let abascus=JSON.stringify(ops);
// localStorage.setItem("arr",abascus);




// console.log(localStorage.getItem("arr"))
// document.write(localStorage.getItem("s"))
// localStorage.removeItem("s")
// document.write(localStorage.key(2))
// // localStorage.clear();
// //sessionStorage.setItem(20,"in")



// //====================spread,rest================

// let obj191={
//     name:"ibrahim",
//     age:44,
//     class:10,
//     div:"a"
// }
// let obj192={
//     name:"madiha",
//     age:18

// }
// let z=[1,4,6,2];
// let y=[90,92,93]
// let c={...obj191,...obj192};
// console.log(c);
// let xy=[...z,...y];
// console.log(xy);


// let[l,n,...mn]=z;
// let {name,age,...r}=obj191;
// console.log(name,age,r);
// console.log(l,n,mn);
// function abcd(...r){
//     console.log("hi");
//     console.log(r);
// }
// abcd(10,20,30,40,50)


// let rope=[10,20]
// function abcd(...r){
//     let sum=0;
//     r.forEach(e=>{
//         sum=sum+e
//     })
//     console.log(sum);
// }
// abcd(10,30,40,50)


// //-----------------------copy-------------------
// let a21=1;
// let a22=a21;
// console.log(a21);
// console.log(a22);
// a21=100;
// console.log(a21);
// console.log(a22);



// // let obj21={
// //     x:100,
// //     y:200
// // }
// // let obj22=obj21;
// // console.log(obj21);
// // console.log(obj22);
// // obj21.x=500;
// // console.log(obj21);
// // console.log(obj22);

// let obj21={
//     x:100,
//     y:200,
//     z:{ 
//         h:200,
//         j:400
//     }
// }
// let obj22={...obj21};
// console.log(obj21.z.h);
// console.log(obj22.z.h);



// let deepobj=JSON.parse(JSON.stringify(obj22))
// obj21.z.h=500;
// console.log(obj21.z.h);

// console.log(deepobj.z.h);
// //--------------------dom---------------------------\
// let div=document.getElementsByTagName("div");
// let div1=document.getElementsByClassName("class")
// let div4=document.querySelectorAll("div")

// // let div2=document.getElementById("id")
// // let div3=document.querySelector("div");
// // let div5=document.querySelector(".class")
// // let div6=document.querySelector("#id")

// // console.log(div,div1,div4);
// // console.log(div2,div3,div5,div6);

// // let head=document.createElement("h1");
// // head.innerText="heading";
// // //div2.appendChild(head)
// // div2.prepend(head)
// // div2.removeChild(head);
// // div2.remove();
// div4.forEach(e=>{console.log(e);})
// let arrdiv=Array.from(div4);
// console.log(arrdiv);

// import {s}from "./main.js"
// import myFunction from "./main.js";
// myFunction()
// console.log(s);


// let a=new Promise((resolve,reject)=>{

//     let x=Math.round(Math.random())
//     console.log(x);
//     if(x){
//         resolve("hi");
//     }
//     else{
//         reject("fail")
//     }
// })
// console.log(a);
// a.then(e=>{console.log("hello",e);}).catch(e=>{console.log("by",e);})


// let b=fetch("https://www.shoppersstack.com/shopping/products/alpha")
// console.log(b);
// console.log(typeof b);
// b.then(e=>{console.log(e);
//     return e.json();
// }).then(data=>{console.log(data);}).catch(e=>{console.log("error");})


// async function mat(){
// let a=await fetch("https://www.shoppersstack.com/shopping/products/alpha");
// let s=await a.json();
// console.log(a);
// console.log(s);

// }

// mat();

// setTimeout(()=>{
//     console.log("hello");
//     setTimeout(()=>{console.log("hi");},2000)
// },4000)
//setInterval(()=>{console.log("hello");},2000)


function obj(name,age){
this.name=name,
this.age=age
};

let ar =new obj("ibad",21)
let ar1 =new obj("wq",22)
let ar2 =new obj("i22d",221)

function test(mood) {
    console.log("hii"+this.name+mood);
    
}

test.call(ar,"good",)
let ab=test.bind(ar,"good",)
ab();




test.apply(ar,["good"])

test.call(ar1)

sessionStorage.setItem("a",20)