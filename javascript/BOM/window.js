//1 object is window inside BOM
//it is use to display popup window
//methods
// alert("i am from browser");//it will provide 1 option
// confirm("are you wont to continue this website");//it will provide 2 option dialouge box provide
// prompt("type your name");//take input from user(dialouge box provide)
// //setInterval
// setTimeout(()=>{
//     window.open("https://www.w3schools.com");//it will open in new tab after 5 sec
// },5000);

// //properties
console.log(window.innerWidth, window.innerHeight);//apart from search bar ,scroll bar (document width,height)
console.log(window.outerWidth,window.outerHeight);//(browser width,height)(include search bar,scroll bar)

//2) object is Screen inside BOM
//properties
//screen.availWidth(with out task bar width)
console.log(screen.width,screen.height,screen.availWidth,screen.availHeight);
console.log(window.innerHeight,window.innerWidth,window.outerHeight,window.outerWidth);
//innerwidth(document width,height)
//avilwidth(without task bar heigth and width)
//outter (browser width,height)
//width,heigth(with task bar)

//3) location obj
//properties
// console.log(location.href);//hole address(path)
// console.log(location.protocol);//http:(not secure)
// console.log(location.hostname);//127.0.0.1
// console.log(location.port);//5500

//open new page in same tab
//href is properties thats why uesing =
// setTimeout(()=>{
//     location.href="https://www.facebook.com/"
// },5000);

//refresh/reload
//  setTimeout(()=>{
//     location.reload();
//     location.assign("https://www.facebook.com/");//it is a methos thats why we use argument(open new page in same tab)
//  },5000);