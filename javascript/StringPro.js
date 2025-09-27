// let s="insha"
// function reverse(s)
// {let n="";
// for(let i=s.length-1;i>=0;i--)
//     {
//         n=n+s[i];
//     }
//     console.log(n);
// }
// reverse("insha")


// function reverse(s)
// {let count=0;
// for(let i=0;i<s.length;i++)
//     {
//     if(s[i]=="a"||s[i]=="e"||s[i]=="i"||s[i]=="o"||s[i]=="u"||s[i]=="A"||s[i]=="E"||s[i]=="I"||s[i]=="O"||s[i]=="U")
//     {
//      count++;
//      }
//  }
//     console.log(count);
// }
// reverse("insha")


// function reverse(s)
// {let count=0;
//     let a="aeiou"
// for(let i=0;i<s.length;i++)
//     {
       
//     if((a.includes(s[i].toLowerCase())) && s[i]!=" " && isNaN(s[i]))

//     {
//      count++;
//      }
//  }
//     console.log(count);
// }
// reverse("inshaINSHA")


//display number of consonants
function reverse(s)
{let count=0;
    let a="aeiou"
for(let i=0;i<s.length;i++)
    {
       
    if((!a.includes(s[i].toLowerCase())) && s[i]!=" " && isNaN(s[i]))
    {
     count++;
     }
 }
    console.log(count);
}
reverse(" inshaINSHA")



function timezone(time){
let hr=parseInt(time.substring(0,3));
let min=parseInt(time.slice(3,5));
let sec=parseInt(time.substring(6,8));
let zone=time.slice(8,10);
if(zone=="PM" && hr!=12){
    hr=hr+12;
}
if(zone=="AM" && hr==12){
    hr=0;
}
console.log(`${hr}:${min}:${sec}`)
 }
timezone("10:20:50PM")
timezone("10:20:50AM")
timezone("12:20:50AM")
timezone("12:03:50PM")


