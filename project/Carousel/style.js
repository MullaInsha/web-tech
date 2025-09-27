let img=document.querySelector("img");
let a=["m1.webp","m2.webp","m3.webp","m4.webp"];
let forward=document.querySelector(".fa-forward");
let backward=document.querySelector(".fa-backward");
let content=document.querySelector(".content")
console.log(content);

let index=0;
forward.addEventListener("click",()=>{
    content.innerHTML="";
index=(index+1)%a.length;
img.src=a[index];

let name=document.createElement("h3");
let price=document.createElement("h3");
let rating=document.createElement("h3");
content.append(name,price,rating);
if(index==0){    
name.innerText="Name:Redmi 13c 5g";
price.innerText="Price:₹8,499";
rating.innerHTML="Rating:<i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i>";
}
else if(index==1){    
    name.innerText="Name:Apple iPhone 15";
    price.innerText="Price:₹65,499";
    rating.innerHTML="Rating:<i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i></i><i class='fa-solid fa-star'></i></i><i class='fa-solid fa-star'></i>";
}
else if(index==2){    
    name.innerText="Name:Realme 12x 5G";
    price.innerText="Price:₹12,999";
    rating.innerHTML="Rating:<i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i>";
}
else if(index==3){    
    name.innerText="Name:Poco C61";
    price.innerText="Price:₹6,499";
    rating.innerHTML="Rating:<i class='fa-solid fa-star'></i>";
    }
    
})

backward.addEventListener("click",()=>{
    content.innerHTML=""
    index=(index-1+a.length)%a.length;
    img.src=a[index];
    let name=document.createElement("h3");
    let price=document.createElement("h3");
    let rating=document.createElement("h3");
content.append(name,price,rating);
    if(index==0){    
        name.innerText="Name:Redmi 13c 5g";
        price.innerText="Price:₹8,499";
        rating.innerHTML="Rating:<i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i>";
        }
        else if(index==1){    
            name.innerText="Name:Apple iPhone 15";
            price.innerText="Price:₹65,499";
            rating.innerHTML="Rating:<i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i></i><i class='fa-solid fa-star'></i></i><i class='fa-solid fa-star'></i>";
        }
        else if(index==2){    
            name.innerText="Name:Realme 12x 5G";
            price.innerText="Price:₹12,999";
            rating.innerHTML="Rating:<i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i><i class='fa-solid fa-star'></i>";
        }
        else if(index==3){    
            name.innerText="Name:Poco C61";
            price.innerText="Price:₹6,499";
            rating.innerHTML="Rating:<i class='fa-solid fa-star'></i>";
            }
            
    })