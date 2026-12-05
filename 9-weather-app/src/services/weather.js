const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function getWeather(city) {
  const response = await fetch(
    `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`,
  );
  // Error handling
  if (!response.ok) {
    if (response.status === 401) throw new Error("Invalid API key!");
    if (response.status === 404) throw new Error("City not found!");
    if (response.status === 500) throw new Error("Server error!");
    throw new Error("Something went wrong!");
  }
  return response.json();
}
