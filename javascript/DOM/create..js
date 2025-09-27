//----------------collection access--------------
// let head=document.getElementsByTagName("h1")
// let head2=document.getElementsByClassName("h1abc")
// let head3=document.querySelectorAll("h1")
// let head4=document.querySelectorAll(".h1abc")

// console.log(head);
// console.log(head2);
// console.log(head3);
// console.log(head4);
// let lastHead=head[1];
// console.log(lastHead);

//-----------individual access-----------
// let head5=document.getElementById("h1Id")
// console.log(head5);
// let head6=document.querySelector("h1");
// console.log(head6);
// let head7=document.querySelector(".h1abc");
// console.log(head7);
// let head8=document.querySelector("#h1Id");
// console.log(head8);




// let anchor=document.querySelector("a");
// anchor.href="https://www.amazon.com/";
// console.log(anchor.href);

// let input=document.querySelectorAll("input")[0];
// input.type="emal"
// console.log(anchor.type+"getting");

// let img=document.getElementsByTagName("img")[0];
// console.log(img);


// let head2=document.getElementsByClassName("h1abc")[0];
// //head2.innerText="<p>hh</p>";
// //head2.innerHTML="I am lerning DOM";
// let a=0;
// let intern=setInterval(()=>{
//     //console.log(a);
//     head2.innerHTML=a;
//     a++;
//     if (a==5) {
//         clearInterval(intern)
//     }
// },1000)
// appendchid,append will add at the last

// let div=document.getElementById("divID");
// let head=document.createElement("h1")
//div.appendChild(head)//we can add only one child at a time

//head.innerHTML="hi how are you"


// let anchor=document.createElement("a");
// anchor.innerText="it is a anchor tag";
//div.appendChild(anchor);
//anchor.href="https://www.amazon.com/"

// console.log(div);
// div.append(head,anchor);

//prepend add as first child
// let div2=document.querySelector("#divID2");
// let span=document.createElement("span");
//div2.prepend(span);
// span.innerText="It is a span";

// let sec=document.createElement("section");
// div2.prepend(span,sec)
// sec.innerHTML="<i>I am section</i>"
//div2.append(sec);

// div.removeChild(head)
//div2.remove();
// let div3=document.getElementById("divID3");
// let taghead=document.getElementsByTagName("h1")
// let queryhed=document.querySelectorAll("h1")
// console.log(taghead);
// console.log(queryhed);
// let addhead=document.createElement("h1");
// addhead.innerText="five";
// div3.append(addhead)

// let queryhed1=document.querySelectorAll("h1")
// console.log(taghead);
// console.log(queryhed);
// console.log(queryhed1);


//we can iterate NodeList by inbulilt method but not htmlCollection
// queryhed1.forEach((e)=>console.log(e))//only for  nodelist
// let queryarray=Array.from(queryhed1);
// console.log(queryarray);
// let collectionarray=Array.from(taghead);
// console.log(collectionarray);

// let arrayOf=Array.of(queryhed1,taghead);
// console.log(arrayOf);

