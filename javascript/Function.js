function abc(x,y,z){
    console.log(x,y,z);
}
abc(5,'g',"abcd");

let y=abc(4,5,6)
console.log(y);//it will reurn  return value of the function



let demo=function(p){
    console.log("hiii");
    console.log(p);
}
demo(56)

//iife
console.log("");
(function (){
 console.log("dsdas");
})()


let arrow= () =>{
console.log("i am  arrow fuction");
}
arrow();
console.log(arrow());



// function result(a,b,sum){
// sum(50,100)//150
// sum(a,b)//30
// }
// function add(a,b){
// console.log(a+b);
// return "add";
// }
// result(10,20,add)//result is higher order function and add is call back function
// add(10,20)
// console.log(add);//entire function
// console.log(add(10,20));
console.log("testing");
// function abc(a,b,diff){
//     //sub();
// console.log(a,b,sub())
// }
// function sub(x,y){
//     console.log(x-y);
//    // return "sub";
// }
// abc(30,10,sub)

// function abc(a,b){
//     return mul(a,b); //this statement makes abc as higher order function

// }
// function mul(x,y){
//     console.log(x*y);
  
// }
// abc(30,10)


//Nested function
// let a=10;
// function outer(){
//     console.log(a);
//     var b=70;
    
//     function inner(){
//     console.log(b)
//     let c=100;
//     console.log(c);
//     }
//    // console.log(c); reference error
//     inner();//can be called only inside outer function
// }
// outer();
//console.log(b);//cannot access b because var has functional scope

//Scope chain
// let a=10;
// let e=5;
// function outerfun(){
//     let a=500;
//     let b=50;
//     function inner(){
//         let c=100;
//         let b=800;
//     console.log(a);//500
//     console.log(b);//800
//     console.log(e);//5
// //console.log(d);
//     }
//     inner();
// }
// outerfun();

//lexical Scope

// function outer1(){
//     let a=10;
//     let b=12;
//console.log(a,b,c);
// console.log(a,b);
// }
// function outer2(){
//     let c=1000;//not possible to executing in outer1
//     outer1();
//     function inner(){
//         console.log(c);
//     }
//     inner();
// //console.log(a);
// }
// outer2();

//closure
// function outer(){
//     let a=50;
//     let b=100;
//     function inner(){
//         console.log(a,b);//a,b is only in closure
//     }
//     inner();
//     return inner;

// }
// //let closure=outer; entire outer functionv                                  8
// let closure=outer();//means inner is called
// closure();//50 100
// console.log(closure());//undefined

//generator function

// function* gen(){
//     console.log("hi");
//     yield 10;
//     console.log("hello");
//     console.log("bye");
//     yield 20;
//     console.log("check");
// }
// gen()//not executing
// console.log(gen);//entire function
// console.log(gen());//return value is generator object
// let genobj=gen();

// console.log(genobj.next());//execution + value,done hi 10,true
// console.log(genobj.next());
// genobj.next();//only execution
// console.log(genobj.next());

//window object
console.log(this);//window object
//this representing current object

function abc(){
    console.log(this);
}
abc()

let obj={
    team:"india",
    players:this,
    fun:function(){
        console.log(this);
    }

}
//console.log(obj)
obj.players
//obj.fun();



//object having function is method