function Comp({ weather, error }) {
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  if (!weather) return <p>Enter a city and click the button 🌍</p>;

  return (
    <div>
      <h2>{weather.name}</h2>
      <p>🌡️ Temperature: {weather.main.temp} °C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>☁️ {weather.weather[0].description}</p>
    </div>
  );
}

export default Comp;
