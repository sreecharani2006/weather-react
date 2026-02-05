import { useState } from "react";
import "./App.css";
import Comp from "./Comp";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "95221a942990bfff4b8c1d5b5ea0c663";

  const getWeather = () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setWeather(null);

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === 200) {
          setWeather(data);
          setError("");
        } else {
          setWeather(null);
          setError(data.message);
        }
      })
      .catch(() => {
        setError("Error fetching data");
        setWeather(null);
      });
  };

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      <Comp weather={weather} error={error} />
    </div>
  );
}

export default App;
