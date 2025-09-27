let img = document.querySelector("img");
console.log("apple");

let arr =["p1.jpg","p2.jpeg","./p3.jpg","./p4.jpg"]
let index = 0;
// setInterval(()=>{
//     index = index + 1 % arr.length;
//     img.src=arr[index]
// },2000);
let backward = document.querySelector(".fa-backward");
let forward = document.querySelector(".fa-forward");
console.log(backward,forward);

forward.addEventListener("click", () =>{
    index = (index + 1) % arr.length;
    img.src=arr[index];
})
backward.addEventListener("click", () =>{
    index = (index-1+arr.length)%arr.length;
    img.src=arr[index];
});