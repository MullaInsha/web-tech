function Details(name,age){
    this.name=name;
    this.age=age;
}
let name1=new Details("Ayesha",18);
let name2=new Details("Madiha",12);
let name3=new Details("Zainab",15);
let name4=new Details("Khadija",10);
let name5={
    name:"Marwa",
    age:8
}
console.log(name1,name2,name3,name4,name5);
console.log(`hi ${name1.name}`);

function greeting(time,mood){
    console.log(`hi ${mood} ${time} ${this.name} and her age is ${this.age}`);
}
greeting.call();//executing with undefined
greeting.apply();//executing with undefined
greeting.bind();//not-executing 



greeting.call(name1,"morningggg","good");
let newabc=greeting.bind(name1,"night","good");
console.log(newabc);//entire function
newabc();
greeting.call(name2);
greeting.call(name3);
greeting.call(name4);
greeting.call(name5);
greeting.apply(name1,["morning","good"])
greeting.apply(name1,["good","morning"])



let obj1={
    name:"shirt",
    price:1500
}
let obj2={
    name:"tshirt",
    price:100
}
   
function abc(shop,place){
    console.log(`I purchased ${this.name} from the ${shop} located in ${place} and price is ${this.price}`);
}
abc.call(obj1,"max","thane")
abc.apply(obj1,["raymond","mumbai"])


   
//__________practice_______________
function product(name,price){
    this.name=name,
    this.price=price
}
let p1=new product("Watch",2000);
let p2=new product("shoes",3000);

function detail(){
    console.log(`Name is ${this.name} and price is ${this.price}`);
}
detail.call(p1);
detail.call(p2); 