let sum=0;
for(let i=1;i<=100;i++){
    if(i%2!=0){
        sum=sum+i;

    }
}
console.log(sum)

let b={name:"insha",age:22,fun:function enjoy(){
    console.log("enjoying");
}}
console.log(b.age);
console.log(b.name);
console.log(b.fun);
b.fun();//important

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.POSITIVE_INFINITY);

let q="kusum";
        let a=20;
       let w=true
       let e=null
       let r;//undefined false
       let obj2={
        x:100
       }
       let arr=[1,2,3]
    
       //true
    //    console.log(isFinite(a));
    //    console.log(isFinite(w));
    //    console.log(isFinite(e));

    //false
    //    console.log(isFinite(q));
    //    console.log(isFinite(r));
    //    console.log(isFinite(obj2));
    //    console.log(isFinite(arr));//puchna hai


    //false
    console.log(isNaN(a));//f
       console.log(isNaN(w));//f
       console.log(isNaN(e));//f

       //true
       console.log(isNaN(q));
       console.log(isNaN(r));
       console.log(isNaN(obj2));
       console.log(isNaN(arr));


       let x="20.98999";
    //    let y=parseInt(x);
    //    console.log(typeof y);
    console.log(parseFloat(x));
    let y=parseFloat(x);
    console.log(typeof y);
     let z=67.3928;
    console.log(z.toFixed(2));
    console.log(z.toExponential());

    let uu="inshas   ";
    console.log(uu.length);
    console.log(uu.toLowerCase());
    console.log(uu.toUpperCase());
    console.log(uu.trim());
    console.log(uu.indexOf("s"));
    console.log(uu.indexOf("s",3));
    console.log(uu.lastIndexOf("s"));
    console.log(uu.lastIndexOf("s",4));
    console.log(uu.startsWith("i"));
    console.log(uu.endsWith("i"));
    console.log(uu.includes("i"));
    console.log(uu[3]);
    console.log(uu.charAt(3));
    console.log(uu.substring(0,3));
    console.log(uu.slice(0,4));
    console.log(uu.split(""));
    console.log(uu.concat("Mulla"));


    // let city="M0M";
    // let rev="";
    // for(let i=city.length-1;i>=0;i--){
    //     rev=rev+city[i];
    // }
    // if(rev==city){
    //     console.log("palindrome");
    // }else{
    //     console.log("not");
    // }
    // console.log(rev);

   
    function cons(fruit){
        let count=0;
        for(let i=0;i<fruit.length;i++){
         let vowel="aeiou";
         if(!vowel.includes(fruit[i].toLowerCase()) && isNaN(fruit[i]) && fruit[i]!=" "){
            count++;
         }
        }
        console.log(count);
    }
   cons("insha")


//    function timezone(time){
//     let hr=parseInt(time.substring(0,3));
//     let min=parseInt(time.substring(3,5));
//     let sec=parseInt(time.substring(6,8));

//     let zone=time.substring(8,10);

//     if(zone=="PM" && hr!=12){
//         hr=hr+12;
//     }
//     if(zone=="AM"&& hr==12){
//         hr=0;
//     }
//     console.log(`${hr}:${min}:${sec}`);


//    }

//    timezone("12:03:50PM")
//    timezone("10:20:50PM")

    //timezone("12:20:50AM")

//    function timezone(time){
//     let hr=parseInt(time.substring(0,3));
//     let min=parseInt(time.slice(3,5));
//     let sec=parseInt(time.substring(6,8));
//     let zone=time.slice(8,10);
//     if(zone=="PM" && hr!=12){
//         hr=hr+12;
//     }
//     if(zone=="AM" && hr==12){
//         hr=0;
//     }
//     console.log(`${hr}:${min}:${sec}`)
//      }
//     timezone("10:20:50PM")
//     timezone("10:20:50AM")
//     timezone("12:20:50AM")


// let num=1234;
// let total=0;
// while(num!=0){
//     let d=num%10;
//     total=total+d;
//     num=parseInt(num/10);
// }
// console.log("sums");
// console.log(total);

// let num=1234;
// let total=0;
// while(num!=0){
//     let d=num%10;
//     total=total*10+d;
//     num=parseInt(num/10);
// }
// console.log("sums");
// console.log(total);

// let ro=Math.random()*6;

// console.log(Math.ceil(ro));


// function timezone(time){
//         let hr=parseInt(time.substring(0,3));
     
//         let min=parseInt(time.substring(3,5));
//         let sec=parseInt(time.substring(6,8));
    
//         let zone="";
    
//         if( hr>=12){
//             if(hr>12){
//                 hr=hr-12;
//             }
           
//             zone="PM"
//         }else if(hr==0){
//             hr=12;
//               zone="AM"
        
//         }else{
//             zone="AM"
//         }
//     min = min.toString().padStart(2, '0');
//     sec = sec.toString().padStart(2, '0');
//     hr = hr.toString().padStart(2, '0');

//         console.log(`${hr}:${min}:${sec}${zone}`);
    
    
//        }
    
//        timezone("00:03:50")
//        timezone("10:30:50")
//        timezone("15:30:50")

//     //    function timezone(time) {
//     //     // Parse the hour, minute, and second from the time string
//     //     let hr=parseInt(time.substring(0,3));
//     //      let min=parseInt(time.substring(3,5));
//     //      let sec=parseInt(time.substring(6,8));
    
//     //     let zone = "";
    
//     //     // Determine AM/PM and convert hour to 12-hour format
//     //     if( hr>=12){
//     //                     if(hr>12){
//     //                         hr=hr-12;
//     //                     }
                       
//     //                     zone="PM"
//     //                 }else if(hr==0){
//     //                     hr=12;
//     //                       zone="AM"
                    
//     //                 }else{
//     //                     zone="AM"
//     //                 }
//     //     // Format minutes and seconds with leading zeros if necessary
//     //     let minStr = min.toString().padStart(2, '0');
//     //     let secStr = sec.toString().padStart(2, '0');
    
//     //     // Print the formatted time
//     //     console.log(`${hr.toString().padStart(2, '0')}:${minStr}:${secStr} ${zone}`);
//     // }
    
//     // // Example usage
//     // timezone("00:03:50"); // Expected output: 12:03:50 AM
//     // timezone("10:30:50"); // Expected output: 10:30:50 AM
//     // timezone("15:30:50"); // Expected output: 03:30:50 PM


//     let obj1={x:500,y:200};
//     let obj4={x:obj1.x}
//     obj1.x=100;
//     console.log(obj1);
//     console.log(obj4);
    


    let emp=[{
        name:"insha",
        age:30
    },
    {
        name:"insha2",
        age:200
    },
    {
        name:"insha3",
        age:31
    }]
let ap=emp.filter(e=>{
    if(e.age>26){
        return e.age

    }
})
console.log(ap);
let div=document.getElementById("app");

// ap.forEach(e=>{
//     h1.innerHTML=e.age;

// })
// try {
//     for (let index = 0; index < ap.length; index++) {
//         let h1=documehnt.createElement("h1")
//         h1.innerHTML = ap[index].age;
//     console.log(h1);
//     div.appendChild(h1);
        
//     }
    
// } catch (error) {
//     console.log(error);
// }


let p=new Promise((resolve,reject)=>{
    let n=Math.floor(Math.random()*4);
    console.log(n);
    if(n>=3){
        resolve("success greater than 4");
    }
    else{
        reject("failde less than 4")
    }
})













