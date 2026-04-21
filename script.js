        let ip=document.querySelector("#ipt");
        let sbt=document.querySelector("#btn");

        async function funn(place){
            try{
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=c8b27eb1f9106ecef55b6148bb17ec1a&units=metric`);     
        let data=await response.json();
        if(data.cod==404){
            document.querySelector("#result").innerHTML =
`<h1>City not found</h1>`;
        }
        else{
                document.querySelector("#result").innerHTML =
        `<h1>${data.name}</h1>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Feels like: ${data.main.feels_like}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Description: ${data.weather[0].description}</p>
        <p>Wind speed: ${data.wind.speed} m/s</p>`
            }
        }
            catch(error){
                        console.log("error:", error);

            }
        }
function handle(){
let place = ip.value;
            if(place==""){
                return;
            }
            else{
            funn(place);
            }
}
        sbt.addEventListener('click',()=>{
            handle();
            });

ip.addEventListener('keydown', (e) => {
     if (e.key=="Enter"){
    handle();
    
    }

}); 


