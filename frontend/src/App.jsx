import React, { useState, useEffect } from 'react';

const App = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Example: Fetch weather for a default city on component mount
  useEffect(() => {
    fetchWeather('London');
  }, []);

  const fetchWeather = async (cityName) => {
    if (!cityName) {
      setError('Please enter a city name.');
      return;
    }
    setLoading(true);
    setError('');
    setWeatherData(null);

    // This is the new URL that points to your backend server
    const url = `http://localhost:3001/weather?city=${cityName}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setWeatherData(data);
      } else {
        setError(data.message || 'City not found.');
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  const toPascalCase = (str) => {
    return str.replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const renderWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white bg-opacity-30 backdrop-filter backdrop-blur-lg rounded-2xl shadow-xl border border-white border-opacity-20 p-8 transform transition-all duration-500 hover:scale-105">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white text-center mb-6 drop-shadow-md font-sans">
          Weather App
        </h1>
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-grow p-4 rounded-xl bg-white bg-opacity-60 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-colors duration-300 shadow-inner"
          />
          <button
            type="submit"
            className="bg-purple-700 text-white p-4 rounded-xl font-semibold hover:bg-purple-800 transition-colors duration-300 shadow-lg transform active:scale-95"
          >
            Get Weather
          </button>
        </form>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="w-12 h-12 border-4 border-t-4 border-white rounded-full animate-spin"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-500 bg-opacity-70 text-white rounded-xl p-4 text-center shadow-lg">
            {error}
          </div>
        )}

        {weatherData && (
          <div className="text-white text-center animate-fade-in-down">
            <h2 className="text-5xl sm:text-6xl font-bold mb-2">
              {weatherData.name}
            </h2>
            <p className="text-lg mb-4">
              {toPascalCase(weatherData.weather[0].description)}
            </p>
            <div className="flex items-center justify-center mb-4">
              <img
                src={renderWeatherIcon(weatherData.weather[0].icon)}
                alt={weatherData.weather[0].description}
                className="w-24 h-24 drop-shadow-lg"
              />
              <span className="text-7xl sm:text-8xl font-bold ml-2 drop-shadow-lg">
                {Math.round(weatherData.main.temp)}°C
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 bg-white bg-opacity-20 rounded-xl shadow-inner">
                <p className="text-sm font-light">Feels like</p>
                <p className="text-xl font-medium">
                  {Math.round(weatherData.main.feels_like)}°C
                </p>
              </div>
              <div className="p-4 bg-white bg-opacity-20 rounded-xl shadow-inner">
                <p className="text-sm font-light">Humidity</p>
                <p className="text-xl font-medium">
                  {weatherData.main.humidity}%
                </p>
              </div>
              <div className="p-4 bg-white bg-opacity-20 rounded-xl shadow-inner">
                <p className="text-sm font-light">Wind speed</p>
                <p className="text-xl font-medium">
                  {weatherData.wind.speed} m/s
                </p>
              </div>
              <div className="p-4 bg-white bg-opacity-20 rounded-xl shadow-inner">
                <p className="text-sm font-light">Pressure</p>
                <p className="text-xl font-medium">
                  {weatherData.main.pressure} hPa
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
