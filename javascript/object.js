function Details(name,age){
    this.usernName=name;
    this.userAge=age;

}
let person1= new Details("insha",22);//better to use uppercase first letter for constructor
//console.log(person1);
let person2=new Details("sam",23);

console.log(person1,person2);
//creating object with object constructor
function Product(name,price,details){
    this.productName=name;
    this.price=price;
    this.details=details;
}
let d1=new Product("shoes",3000,"naika");
let d2=new Product("watch",2000,"firebolt");
console.log(d1,d2);


let literal={
    name:"aiyahoo",
    msg:2500,
    completed:false,
    demo:function(){
        console.log("bye bye");
    },
    fruits:["apple","mango","grapes"]

}
console.log(literal);
let obj=new Object();
console.log(obj);//still display name property
obj.name="aiyahoo";

//ways to access object property
console.log(literal.name);
console.log(literal["msg"]);


//ways to write object property
let a={
    name:"insha",
    "age":22,
    5:2000,
    2:99

}
console.log(a.name,a["name"]);
console.log(a.age,a["age"]);
console.log(a[2],a["2"]);
 //ways to update property
 a.name="samiha";
 a["age"]=23;

 //way to delete property
 delete a[5]

 //way to add
 a["5"]=2000


 console.log(a);

 console.log(Object.keys(a));
 console.log(Object.values(a));
 console.log(Object.entries(a));
 console.log(Object.entries(a)[0]);
 console.log(Object.entries(a)[3]);
 Object.freeze(a)//not able to add,delete,modify
 
 a["9"]=900
 console.log(a);
 let b={
    name:"insha",
    "age":22,
    

}
Object.seal(b)//we cannot add,delete but can modify
b.age=21;
console.log(b);

//all freeze are seal but all seal is not freeze
console.log(Object.isFrozen(a));
console.log(Object.isFrozen(b));

console.log(Object.isSealed(a));
console.log(Object.isSealed(b));



// let obj={
//     value:100,
//     Increment:function(){
//         this.value++
//     }
// }
// obj.Increment();
// console.log(obj.value);


let obj1={a:1,b:2};
let obj2={b:3,c:4};
let obj3=Object.assign({},obj1,obj2);
console.log(obj3);


var person={
    
    getName:function(){
        return this.name;
    }
}

console.log(person.name);

//merging
console.log(obj1);
Object.assign(obj1,obj2)
console.log(obj1);

let spread={...obj1,...obj2}
console.log(spread);

//-----------------sir----------

//14/06/2024-----------------------------------
// 2 ways to merge object: 
//1.)Object.assign() : Modifies original object

let ipl = {
            winner : "KKR", //to access: ipl["winner"] OR ipl.winner
          };

let ipl2 = {
             trophies : 3,
           };
console.log(ipl);
// Object.assign(ipl, ipl2);
console.log(ipl);        

//2.)Sprint Operator is used to copy elements,Used to merge or copy elements
//It does not modify original Object, For permanent change store it in a variable
console.log({...ipl, ...ipl2});

let mergedObject = {...ipl, ...ipl2};
console.log(mergedObject);

//Destructuring(Important for REACT) : To use Object properties without Object reference and use properties of Objectdirectly 
//{} : Object Destructuring
//[] : Array Destructuring

// let food = {
//               name: "Biryani",
//               type: "chicken",
//               price: 150
//            }

//Step 1: declare a variable
// let a = food;  With this we would have to use Object reference if we would have wanted to use properties of object    
// let {name, type, price} = food;
// console.log(food.name); //With object reference
// console.log(name); //We don't need to take object reference
// console.log(type);

// // ============================ Do it yourself Example for Destructuring
let employee = {
                  name: "Shubham",
                  position: "Sr. Software Developer",
                  salary: 9999999999
               }

//Step 1: declare a variable
let {name, position, salary} =  employee;
console.log(employee.name);
console.log(name);

console.log(employee.position);
console.log(position);

console.log(employee.salary);
console.log(salary);