async function getWeather(){

const city = document.getElementById("city").value

if(city === ""){
document.getElementById("weatherResult").innerText = "Enter a city name"
return
}

const apiKey = "9549c19b29d96dc460adf2f8ff600707"
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

try{

const response = await fetch(url)
const data = await response.json()

if(data.cod == "404"){
document.getElementById("weatherResult").innerText = "City not found"
return
}

document.getElementById("weatherResult").innerHTML =
`
<h2>${data.name}</h2>
<p>Temperature: ${data.main.temp} °C</p>
<p>Weather: ${data.weather[0].description}</p>
<p>Humidity: ${data.main.humidity}%</p>
`

}
catch(error){
document.getElementById("weatherResult").innerText = "API Error"
}

}