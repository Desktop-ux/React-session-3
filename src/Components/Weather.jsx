import { useState, useEffect } from "react";

const Weather = () => {
  const [city, setCity] = useState("");    // default city
  const [weather, setWeather] = useState(null);  // weather data
  const [loading, setLoading] = useState(false); // loading status
  const [error, setError] = useState("");        // error messages

//   const API_KEY = "70fc92a72115aa36313a79df1b46c2ae";

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=630eb0036eb2406bab5163749252108&q=${city}&days=1&aqi=no&alerts=no`
      );
      if (!res.ok) throw new Error("City not found ❌");
      const data = await res.json();
      console.log(data);
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();  // runs once initially
  }, []);           // [] = empty deps = run only on mount

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-900 text-white rounded-md shadow-lg w-96">
      <h2 className="text-2xl font-bold mb-4">🌦 Weather App</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
          className="px-4 py-2 rounded text-white"
        />
        <button
          onClick={fetchWeather}
          className="bg-blue-600 px-3 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {weather && (
        <div className="text-center">
          <h3 className="text-xl font-semibold">{weather.location.name}</h3>
          <p className="text-lg">{weather.current.temp_c}°C</p>
          <p className="capitalize">Humidity: {weather.current.humidity}, Wind speed: {weather.current.wind_kph} Km/hr</p>
        </div>
      )}
    </div>
  );
};

export default Weather;