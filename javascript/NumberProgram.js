// let name="insha"
// let sname="mulla";
// console.log(`${name} ${sname}`);
// console.log("${name} ${sname}");
// console.log('${name} ${sname}');

// let a=30
// let b=40
// console.log(`the difference between ${a-b}`);



let name=`insha`;
let age=21;
let address="Padgha";
let mob=7769921349;
console.log(`My name is ${name},
I am ${age} year old,
I live in ${address},
My mobile number is ${mob}`)


// let dnumber=10.65971;
// console.log(parseInt(dnumber));//10 if we want only int value
// console.log(Math.round(dnumber));//11 if we want approximate value
// console.log(Math.floor(dnumber));// close to parseInt only minimum value
// console.log(Math.ceil(dnumber));// irrespective of decimal value will increase the number by 1 


let dnumber=11.55971;
console.log(parseInt(dnumber));//11 if we want only int value
console.log(Math.round(dnumber));//12 if we want approximate value
console.log(Math.floor(dnumber));// 11 close to parseInt only minimum value
console.log(Math.ceil(dnumber));//12  irrespective of decimal value will increase the number by 1 


let number=9;
console.log(Math.sqrt(number));

let number2=16;
console.log(Math.sqrt(number2));
let perfectSquare=Math.sqrt(number2).toFixed(2)
console.log(perfectSquare);
console.log(Math.pow(number2,2));
console.log(Math.pow(number2,0.5));
let random=Math.random()*6;
let ran=Math.ceil(random)
console.log(ran);


let random1=Math.random()*30;
let ran1=Math.ceil(random1)
console.log(random1,ran1);


console.log("sum of digit")
let num=456;
let sum=0;
while(num!=0){
    let d=num%10;
    sum=sum+d;
    num=Math.floor(num/10);

}
console.log(sum)


function abc(){
    console.log("hi")
    return console.log("bye")//default value is undefined

    console.log("hbhj")//not printed as it is after return stmt
}
console.log(abc())
// let a=abc();
// console.log(a)


function demo(){
    let a=10;
    let b=20;
    console.log(a,b);
    console.log(b);
}
demo()


function demo1(a,b){
       console.log(a,b);
  
}
demo1(10,20)
demo1()//output undefined  for a and b


function number1(a){
    if(a%2==0){
        console.log("even number")
    }
    else{
        console.log("odd number")
    }
}
number1(10);
number1(15);


//let p=;
// function reverse(num){
//     let reverse=0;
// while(num!=0){
//     let d=num%10;
//     reverse=reverse*10+d
//     num=parseInt(num/10);
// }
// console.log(reverse)

// }
// reverse(prompt("enter the number"))



// let num=prompt();
// let b=a;
// let reverse=0;
// while(num!=0){
//     let d=num%10;
//     reverse=reverse+d*d*d;
//     num=parseInt(num/10);
// }

// if(reverse==b){
// console.log("am");
// }
// else{
//     console.log("not")
// }



