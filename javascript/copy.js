// ///copy by value 
// let a=10;
// let b=a;
// console.log(a);
// console.log(b);
// a=30;
// console.log(a);
// console.log(b);

// //copy by reference
// let obj={
//     x:100,
//     y:200
// }
// let obj1=obj;
// console.log(obj);
// console.log(obj1);
// obj.x=500;
// console.log(obj);
// console.log(obj1);
// obj1.y=600;
// console.log(obj);
// console.log(obj1);


// //shallow copy//new address
// let object={
//     x:100,
//     y:200
// }
// let object1={...object};
// console.log(object);
// console.log(object1);
// object.x=500;
// console.log(object);
// console.log(object1);
// object1.y=800;
// console.log(object);
// console.log(object1);

//deep copy
let o={
    x:100,
    y:200,
    po:{
        l:90,
        m:80
    }
}
let ob={...o};
console.log(o);
console.log(ob);
let str=JSON.stringify(ob);
let deepobj=JSON.parse(str);
o.po.l=500;
console.log(o);
console.log(deepobj);

