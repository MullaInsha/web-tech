// let a=[true,"insha",123,null,undefined];
// console.log(a);

// let b=new Array();
// b[0]=23;
// b[1]=45;
// b.push(54)
// console.log(b);


// let c=Array.from("insha hkjkl");
// console.log(c);

// let d=Array.of("insha","sufyan","mulla");
// console.log(d);  
// console.log(d.slice(1,2));  


// console.log(d.indexOf("mull"));
// let cd=c.concat(d);
// console.log(cd);


// let bb=[true,"insha",13,18,20,null,undefined];
// console.log(bb.toString());
// console.log(bb.join(' '));


// console.log(bb.some((age)=>{
//     return age>=18;
// }));

// console.log(bb.every((age)=>{
//     return age>=18;
// }));



// let a=[12,3,4,5,];
// a.forEach(function(e,i,array){
//     console.log(e,i,array);
   
// })
// //console.log(s);


// let ipl=["csk","Mi","kkr","gt","rr","dc","rcb"];
// let storeipl=ipl.forEach(function (e,i,array)
// {
//     console.log(e,i,array)
//     return e;
// });
// console.log(storeipl);//undefined 





//-----------------sir------------------
// let ipl=["csk","Mi","kkr","gt","rr","dc","rcb"]

// let conArray=new Array();
// let af=Array.from("hello");
// console.log(ipl,conArray,af);
// let aof=Array.of("hi","hello","bye");
// console.log(aof);

//this methods modify original array
// let ipl=["csk","Mi","kkr","gt","rr","dc","rcb"];
// console.log(ipl);

// //to remove last element
// //not need any argument bydefalut remove last element
// ipl.pop();
// console.log(ipl);
// //to adda elemnt in array
// ipl.push("kochi","pune");//it will adda at the end of array
// console.log(ipl);
// //it will remove 1st element
// ipl.shift();
// console.log(ipl);
// //to add again element in 1st position
// ipl.unshift("Mumbai");
// console.log(ipl)//['Mumbai', 'Mi', 'kkr', 'gt', 'rr', 'dc', 'kochi', 'pune']
// //how to remove perticular element in array(inbetween element romove)
// //splice(it will remove element as well as add element)
// //accaept two argument
// //1st is index of start point
// //2nd is how many elements we wont to rvemove
// ipl.splice(3,2);
// console.log(ipl);//['Mumbai', 'Mi', 'kkr', 'dc', 'kochi', 'pune']

// //to add and remove element using splice
// //we can add multiple element and multiple element we can renmove
// //where we remove element their we add element
// ipl.splice(3,0,"GL","GUjrat");// not remove any elemenet but add element 
// console.log(ipl);

//==================================17 june=========================
// let ipl=["csk","Mi","kkr","gt","rr","dc","rcb"];
// //how to reverese the array
// //modify the original array
// //ipl.reverse();
// console.log(ipl);
// //how to iterate the array
// //1) foreach method
// //for each func accept 1 argument call back fun
// // call back function is a higer order argument accept 3 argument
// //1.element
// //2.index
// //array
// //this function is a anomays function`
// let storeipl=ipl.forEach(function (e,i,array)
// {
//     console.log(e,i,array)
//     return e;
// });
// console.log(storeipl);//undefined 
// //return  value is undefined
// //it has void retun type

// //2.)using map method
//it will return each and every array
// let mapipl=ipl.map((e,i,a)=>{
//     console.log(my fav team is ${e} that index value is ${i} it belongs to ${a});
//     return e.toLowerCase();
// })
// console.log(mapipl);//return all array
// //it will return value (copy of the actual array)it is a return type of array
// //it will (copy of the actual array) and we can change the array(lowercase)
// //3)filter method
// ipl.filter((e,i,a)=>{
//     console.log(my fav team is ${e} that index value is ${i} it belongs to ${a});
// }
// )

// //4.)find 
// ipl.find((e,i,a)=>{
//     console.log(my fav team is ${e} that index value is ${i} it belongs to ${a});
// })

// //practice
// let array=[1,2,3,4,5];
// let storeArray=array.forEach(function(e,i,a){
//     console.log(${e}*10);
// })

// let MapArray=array.map((x)=>{
//     console.log(x*10);
//     x=x*10;
//     return x;// [1, 2, 3, 4, 5]
   
// });
// console.log(array);
// console.log(MapArray);

// //filter method
// let number=[0,1,2,3,4,5];
// let filterdnumber=number.filter((e)=>{
//     console.log(e);
//     if(e)
//         {
//             return e;
//         }
// });
// console.log(filterdnumber);
// let oddnumber=number.filter((e)=>{
//     if(e%2==1)
//         {
//             return e;
//         }
// });

// console.log(oddnumber);

// let evennumber=number.filter((e)=>{
//     if(e%2==0)
//         {
//             return e;
//         }
// });
// console.log(evennumber);


//====================filtered array by using map method==============
// //it will return each and every element
// let ipl=["csk","Mi","kkr","gt","rr","dc","rcb"];
// let fiterarryInMap=ipl.map((e)=>{
//     if(e.includes("c")){
//         return e;
//     }
// });
// console.log(fiterarryInMap);//['csk', undefined, undefined, undefined, undefined, 'dc', 'rcb']
// //============by using filter method==============
// //fiter return array which condition statisfied
// //it will return collection of object
// let filteredIpl=ipl.filter((e)=>{
//     if(e.includes("c")){
//         return e;
//     }
// });
// console.log(filteredIpl);//['csk', 'dc', 'rcb']

// let filteredipl=ipl.filter((e)=>{
//     if(e.endsWith("r")){
//         return e;
//     }
// });
// console.log(filteredipl);//['kkr', 'rr']

// //========================by using  find method===============
// //it will return 1 object
// let findcsk=ipl.find((e)=>{
//     if(e=="csk"){
//         return e;
//     }
// });
// console.log(findcsk);//csk====>using find
// ////['csk']==>using fiter
// //['csk', undefined, undefined, undefined, undefined, undefined, undefined]====>using map

// function product(name,price,rating)
// {
//     this.productName=name;
//     this.productPrice=price;
//     this.productRating=rating;
// }
// let product1=new product("baby powder",150,5);
// let product2=new product("shirt",1000,3);
// let product3=new product("mobile",12000,4);
// console.log(product1,product2.product3);
// let arrayProduct=[product1,product2,product3];//{productName: 'baby powder', productPrice: 150, productRating: 5}

// //to print only shirt product name data
// let shirtProduct=arrayProduct.find((e)=>{
//     if(e.productName=="shirt")
//         {
//             return e;
//         }
// });
// console.log(shirtProduct);

// let goodProduct=arrayProduct.filter((e)=>{
//     if(e.productRating>3)
//         {
//             return e;
//         }
// });
// console.log(goodProduct);

//---------------sir-----------------
// let ipl=["mi","csk","kkr","rcb"];
// let number=[10,20,30,40,50];

// //reduce fun is a higher orderd fun
// //it accept 4 argumner
// //1.)accumlater(sum) by defalut store 1st index
// //2)current elemet
// //3)index
// //4)array
// //it will aslo iterate the array
// //to find total or perform operation use reduce method
// //it will startv index left to right
// let sumNumbers=number.reduce((a,ce,i,ar)=>{
//     //console.log(a,ce);
//     return a+ce
// });
// console.log(sumNumbers);

// //multiplication
// let multiplication=number.reduce((a,ce,i,ar)=>{
//    // console.log(a,ce);
//     return a*ce;
// });
// console.log(multiplication);

// //it will startv index right to left
// //reduceRight()

// let mulNumber=number.reduceRight((a,ce)=>{
//     console.log(a,ce);
//     return a*ce;
// });
// console.log(mulNumber);

// //to check no divisible by 10
// //every()
// //it will check each and every condition check 
// //it will return boolean value
// //if all conditions  are satisfied then return true other wise disply false
// //it is used for verification
// let BooleanArray=number.every((e)=>{
//     if(e%20==0)
//     return e;//false(every element is not divisble by 10 so)
// });
// console.log(BooleanArray);

// //it will check every value but it will return true if any one condition is satisfied
// //some()
// let secondArray=number.some((e)=>{
//     if(e%20==0)
//         {
//             return e;
//         }
// });
// console.log(secondArray);

//==============sorting method===========
//sort method modify the original array
//it will use to sort the array in acsending order
// let ipl=["mi","csk","kkr","rcb"];
// ipl.sort();
// console.log(ipl);

// let num=[5,2,4,1];
// num.sort();
// console.log(num);

// let numbers=[1,10,2,5,20,10,6];
// numbers.sort();
// console.log(numbers);//[1, 10, 2, 20, 5, 6] it will considered 1st char/digit inside number and sort
// //to overcome this problem we wont to pass two argumnet
// //a--> 2nd value(index)
// //b-->1st value(index)
// //it will perform like bubble sorting
// //if we give negetive ans of minus operation then it will sort
// numbers.sort((a,b)=>{
//    // console.log(a,b);
//     return a-b;
// });
// console.log(numbers);//[1, 2, 5, 6, 10, 20]
//=============================================================
//similar to string
//to find index number 
//it will display index of specific number is present in array.
//if we  have two 10 values it go with the indexof or lastindexof method 
// let numberIndex=numbers.indexOf(10);
// console.log(numberIndex);//1 search from left to right

// let numberIndexlast=numbers.lastIndexOf(10);
// console.log(numberIndexlast);//1 search form right to left
//index number is same for both method

// let mergedArray=numbers.concat(ipl);
// console.log(mergedArray);//[1, 10, 2, 5, 20, 10, 6, 'csk', 'kkr', 'mi', 'rcb']

//if we give part of array go with slice method
// let sliceArray=numbers.slice(2,5);
// console.log(sliceArray);//[2, 5, 20]

//how to convert the array to string
//1)toString()
//2)join()
//1 diff
//toString not accept any argument
//join accept argument
//not modify the original array
// let games=["cricket","kabadi","hockey"];
// let stringGames=games.toString();
// console.log(stringGames);//cricket,kabadi,hockey

// let joinGames=games.join(" ");
// console.log(joinGames);//cricket kabadi hockey

//let a=["insha","apple","grapes"]
//let a=[1,10,2,5,20,10,6];
//a.sort((a,b)=>a-b);
// a.sort();
// document.write(a);

// let numbers=[1,10,2,5,20,10,6];
// numbers.sort();
// console.log(numbers);


// let a=[2,4,6,8,10,11];
// a.forEach(element => {
//     console.log(element);
// });
// let b=a.map(ele=>{
//     return ele*10;
// })
// console.log(b);
// let c=a.filter((e)=>{
//     if(e%2==0){
//         return e;
//     }
// })
// console.log(c);
// let d=a.find((e,i,a)=>{
//     if(e%2==0){
//         console.log(e,i,a);
//         return e;
//     }
// })
// console.log(d);




// let mapi=a.map(e=>{
//     if(e.includes("i")){
//         return e;
//     }
// })
// console.log(mapi);
// let fil=a.filter(e=>{
//     if(e.includes("i")){
//         return e;
//     }
// })
// console.log(fil);
//let a=["sufyan","insha","ice-cream","mulla"];
// let fin=a.find(e=>{
//     if(e.includes("i")){
//         return e;
//     }
// })
// console.log(fin);
let a=[1,2,3,4]
let acc=a.reduce((accu,e)=>{
    accu=accu+e
    return accu;
})
console.log(acc);