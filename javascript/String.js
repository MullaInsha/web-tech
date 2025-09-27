
//creating string in 3 ways
//1-single quote,2-double quote,3-bacticks
let name="java script";
let length=name.length;
console.log(length);
//transform
let cap=name.toUpperCase()
console.log(cap)
let lower=name.toLowerCase()
console.log(lower)

//remove space
let strWithoutTrim="        insha mulla        ";
let trimstr=strWithoutTrim.trim();
console.log(trimstr)
console.log(trimstr.length)
console.log(strWithoutTrim.length)

//searching
let ele="election result"
console.log(ele.indexOf("r"))
console.log(ele.indexOf("t"))//left to right index value is same
console.log(ele.lastIndexOf('t'))//rigth to left
console.log(ele.indexOf("e",3)) //starts sear
console.log(ele.lastIndexOf('t',12))
console.log(ele.startsWith("ele"));
console.log(ele.endsWith("lt"));
console.log(ele.includes(" "));
console.log(ele.includes("re"));



//substring //accessing single and multiple string
let wc="lets hope india will win world cup";
console.log(wc.charAt(5))//h
let oneChar=wc.charAt(5);
console.log(oneChar)//h
console.log(wc[5])//h
console.log(wc.substring(5,9));
console.log(wc.lastIndexOf('w'))
console.log(wc.substring(5));
// console.log(wc.substring(0,-1));//not accept -ve value
// console.log(wc.substring(-1));

console.log(wc.substring(25,31));//25 including ,31 excluding
console.log(wc.slice(5,9));
console.log(wc.slice(5));
console.log(wc.slice(0,-1));
console.log(wc.slice(-1));//accept -ve value and can be use with array also

//replace
let text = "Hello world is beautiful!";
let result = text.replace("world", "Earth");

console.log(result);


//convert to array
let mock="this week mock along with css";
console.log(mock.split(""));
console.log(mock.split(" "));
console.log(mock.split("m"));

//merging string

let a="insha";
let b="mulla";
console.log(a+b);
console.log(a.concat(b));
console.log(a.concat(" ",b));
console.log(a.concat(" my "+" name "+b));
console.log(a.join("|"))












