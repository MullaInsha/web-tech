// for(let i=1; i<=100;i++)
//     {
//         console.log("hey: "+i);
//     }

//     //20-50
//     console.log("")
//     for(let i=20; i<=50;i++)
//         {
//             console.log(i);
//         }
//         console.log("")

//         //70-30
//         for(let i=70;i>=30;i--)
//             {
//                 console.log(i)
//             }

//   //-----------------------------------sum------------------------------------------------

//    //sum of 1 to  100
//    let total=0;
//    for(let i=1;i<=100;i++)
//     {
//        total=total+i;
//     }   
    
//     console.log(total)


//     //200-700 sum           
//     let add=0;
//     for(let i=200;i<=700;i++)
//         {
//             add=add+i;
//         }
//         console.log(add)
// //-----------------------------------------------evven-odd-------------------------------

// //200-500 odd numbers sum:
// //we can use == or ====
// let odd=0;
// for(let i=200 ;i<=500;i++)
//     {
//         if(i % 2===1) //i%2!=0
//             {
//                 odd=odd+i;
//             }
//     }

//     console.log("total of odd: "+odd)


//     //300-700 divisible by 6 numbers addition
//     let div=0;
//     for(let i=300;i<=700;i++)
//         {
//             if(i % 6==0)
//                 {
//                     div=div+i;
//                 }
//         }
//         console.log("div by 6 numbers sum="+div)


//        // --------------------function--------------------------------

//        function abc() //globle scope
//        {
//         console.log("hiii");
//        }

//        abc();//hii


//        //--------------------method-----------------------------------------------

//        let obj1=
//        {
//         x:100,
//         name:"kusum",
//         fun:function abcd()
//         {
//             console.log("bye")
//         }

//        }
//        console.log(obj1)
//        console.log(obj1.name)
//        obj1.fun();



       //-----------------------------Number inbuild Properties------------------------------------------

       console.log(Number.MAX_VALUE);//it wii show the max value we can store inside number
       console.log(Number.MIN_VALUE)
       console.log(Number.POSITIVE_INFINITY)
       console.log(Number.NEGATIVE_INFINITY)
       console.log(Number.MIN_SAFE_INTEGER);
       console.log(Number.MAX_SAFE_INTEGER);

       //-----------------------------Number inbuild function-------------------------
       //null, undefined, false, true, or an empty string. =====false

// inbuilt function
// isNaN()
// isFinite()
// parseInt()
// parseFloat()

// inbuit method
// toFixed()
// toExpnential()
console.log("checking")
console.log(isNaN(34));
console.log(isFinite(34));
console.log(isFinite("insha"));
console.log("parseINt")
let a=parseInt("sb");
console.log(typeof(a));
let b=parseFloat("8.4");
console.log(b);


     let q="kusum";
    //    let w=true
    //    let e=null
    //    let r;//undefined
    //    let obj2={

    //     x:100
    //    }
    //    let arr=[1,2,3]
    //    console.log(isFinite(q)); //false (to check whether its the number is not)
   // In JavaScript, isFinite("123") returns true because the function first converts the string "123" to the number 123, which is a finite number.
   console.log(isFinite("123"));
    //    console.log(isFinite(w)); //true coz true menas number that is= 1
    //    console.log(isFinite(e)); //true coz  null means=0 number
    //    console.log(isFinite(r)); //false coz it undefined
    //    console.log(isFinite(obj2)); //false coz  we but number as well as string in object
    //    console.log(isFinite(arr)); //false coz 


    //    //----------------------NaN----------------------------------------
    //    //it will check whether it is not a number or not
    console.log(isNaN('123')) //in JavaScript actually returns false. This is because '123' can be converted to the number 123, which is not NaN (Not-a-Number).

   console.log(isNaN(q)); //true
    //    console.log(isNaN(w)) //false


    //--------------------------------------------------------------------------

    let str="123"
    console.log(typeof str)//string

    //when we perform operation it it will consider as number
    console.log(str-100)//23

    let intstr=parseInt(str)//convert string to pure number (str to number)
    console.log(typeof intstr); //number

    let str2="123.45"
    console.log(typeof str2)//string

    //convert String to Float
    let floatstr=parseFloat(str2)
    console.log(typeof floatstr) //number


    //-----------------------------------------------------------------------

    //want number after decimal-point as we need
    //after decimal how many digit you want fix it there

    let t=12.34455
    console.log(t.toFixed(2))//only 2 digit will display after decimal point

    let y=23.0000000
    console.log(y.toExponential())//power


    //coercion
    console.log(10+20);//30
    console.log('10'+2);//1020
    console.log(10+Number('2'));//12
    console.log(parseInt(Number('k')+Number('l')))
    console.log('20'-'40');//-20
    console.log(0+true);//1
    console.log('10'-60);//-50
    console.log('0'==false);//true
    console.log(1==true);//true
 