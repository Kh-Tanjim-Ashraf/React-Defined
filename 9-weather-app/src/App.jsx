import SearchForm from "./components/SearchForm";
import WeatherCard from "./components/WeatherCard";
import { getWeather } from "./services/weather";
import { useState, useEffect } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  // Passes default city name, since a user will initially get the weather report of "Dhaka" by default
  async function handleSearch(city = "Dhaka") {
    try {
      setLoading(true);
      const data = await getWeather(city);
      setCity("");
      setWeather(data);
      console.log(data);
    } catch (error) {
      console.log(error);
      setLoading(false);
    } finally {
      console.log("Data fetch completed!");
      setLoading(false);
    }
  }

  // Execute & fetch the weather report from the OpenWeather API endpoint when the component loads
  useEffect(() => {
    handleSearch();
  }, []);

  // console.log(weather !== null ? weather : "Data loading...");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold text-slate-800">Weather App</h1>
      <SearchForm city={city} setCity={setCity} handleSearch={handleSearch} />
      <WeatherCard loading={loading} data={weather} />
    </div>
  );
}

export default App;
