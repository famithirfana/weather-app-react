import { useState } from 'react';
import './App.css';
function App() {
  
  const [city, setCity] = useState("");
   const [weather, setWeather] = useState(null);

  const handleSearch = async () => {
    try {
      const apiKey = "99558174aed4cdc80896b307a00439b4";

      if (!city) {
        alert("Please enter a city name ☺️");
        return;
      }

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod === 404) {
        alert("City not found 😭 please enter a valid city name");
        return;
      }

      setWeather(data);
      setCity("");
    } catch (error) {
      alert("Something went wrong 😭 please try again");
    }
  }
  return (
    <div className="App">
     <h1>Weather App 🌤️ </h1>
     <p>Get the current weather of any city</p>

     <div className="search-box">
     <input 
     type="text"
     placeholder="Enter city name"
     value={city}
     onChange={(e)=> setCity(e.target.value)}
     />
     <button onClick={handleSearch}> Search</button>
    </div>

     {weather && weather.main && (
  <div className="weather-card">
    <h2>{weather.name}</h2>
    <p> 🌡️ Temperature:{weather.main.temp} °C</p>
    <p> 🌤️ Weather: {weather.weather[0].description}</p>
    <p> 💨 Wind: {weather.wind.speed} m/s</p>

       <img
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
  alt="weather icon"
/>
    
  </div>
)}
    </div> 
  );
}
export default App;
