import SearchForm from "./components/SearchForm";
import WeatherCard from "./components/WeatherCard";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold">Weather App</h1>
      <SearchForm />
      <WeatherCard />
    </div>
  );
}

export default App;
