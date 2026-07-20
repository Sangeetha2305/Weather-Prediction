import { useState } from "react";
import "./index.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "be5a5abe6c4663335e5d694c46016441";

  const getWeather = async () => {
    if (!city.trim()) {
      alert("Please enter a city");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert("City not found");
        setWeather(null);
      }
    } catch (error) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="container">
      <div className="weather-box">
        <h1>🌤 Weather Prediction</h1>

        <input
          type="text"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>

        {weather && (
          <div className="result">
            <h2>{weather.name}</h2>
            <h1>{weather.main.temp}°C</h1>
            <h3>{weather.weather[0].main}</h3>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;