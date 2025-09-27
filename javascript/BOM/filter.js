let main=document.querySelector("main")
async function pro(){
    let d=await fetch("https://www.shoppersstack.com/shopping/products/alpha");

    let h=await d.json();
    let data=h.data
    console.log(d);
    console.log(h);
    console.log(data);
    main.innerHTML="";
    data.forEach(e => {
      main.style="display:block";
      main.innerHTML=main.innerHTML+`<div id="${e.productId}">

      <img src="${e.productImageURLs[0]}" alt="not found">
      <h4>${e.name}</h4>
      <h3>${e.price}</h3>
      <h3>${e.rating}</h3>
      
      </div>`
    });
}


pro();