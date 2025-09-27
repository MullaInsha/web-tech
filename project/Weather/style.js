let input=document.querySelector("input");
let btn=document.querySelector("button");
let container=document.querySelector("#content");

console.log(input,btn,container);

btn.addEventListener("click",async()=>{
    container.innerHTML=""
    let key=`d936b6a34be613e8026b5987b46f85ad`;
    let dataFromServer=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${key}`)
    let data=await dataFromServer.json();

    if(dataFromServer.status==200){
        let cityName=document.createElement("h3")
    let Temperature=document.createElement("h3")
    let climate=document.createElement("h3")
    let windSpeed=document.createElement("h3")
    let humidity=document.createElement("h3")

    cityName.innerHTML=`City Name:${data.name}`;
    Temperature.innerHTML = `Temperature: ${(data.main.temp - 273.15).toFixed(2)}°C`;

    climate.innerHTML=`Climate:${data.weather[0].main}`;
    windSpeed.innerHTML=`Wind speed:${data.wind.speed}km/hr`;
    humidity.innerHTML=`Humidity:${data.main.humidity}%`;

    container.append(cityName,Temperature,climate,windSpeed,humidity);

    }else{container.innerHTML="City not found"}

    
    console.log(dataFromServer);
    console.log(data);   
})

