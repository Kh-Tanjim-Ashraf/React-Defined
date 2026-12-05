import { MapPin, Droplet, Wind, Thermometer } from "lucide-react";

export default function WeatherCard({ loading, data }) {
  const weatherMain = data?.main;
  const weatherMetadata = data?.weather?.[0];
  const iconCode = weatherMetadata?.icon ?? "03d";
  const description = weatherMetadata?.description ?? "Weather condition";

  const weatherIconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  function titleCase(str) {
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  return (
    <div className="rounded-2xl px-6 py-8 border border-gray-100/80 shadow-md min-w-lg flex flex-col">
      {loading === false ? (
        <>
          {/* Top Part (Flex) */}
          <div className="flex gap-4 items-center pb-2">
            {/* Weather Icon */}
            <div className="p-2">
              <img src={weatherIconURL} alt={description} />
            </div>
            {/* Weather Info */}
            <div className="grow">
              {/* Right Part: Weather Information (Main/Col) */}
              <div className="flex flex-col gap-2 text-slate-800">
                {/* Map-Pin Logo, City (Flex) */}
                <div className="flex items-center py-2">
                  <span className="flex-[1/2]">
                    <MapPin className="text-slate-800 w-8 h-8" />
                  </span>
                  <p className="flex-2 pl-1 text-2xl font-semibold">
                    {data?.name}, {data?.sys?.country}
                  </p>
                </div>
                {/* Temparature */}
                <p className="font-bold text-5xl text-blue-500 py-1">
                  {weatherMain?.temp} °C
                </p>
                {/* Weather Description */}
                <p className="text-xl font-semibold py-2">
                  {titleCase(description)}
                </p>
              </div>
            </div>
          </div>
          <hr className="text-gray-200" />
          {/* Bottom Part (Flex) */}
          {/* Weather Info (Metadata) */}
          <div className="flex gap-8 pt-2 divide-x divide-gray-200">
            {/* Humidity (Flex) */}
            <div className="flex w-full gap-2 px-1 py-2 justify-center items-center">
              {/* Logo-Part (Left) */}
              <span>
                <Droplet className="text-blue-400" />
              </span>
              {/* Text,Value-Part (Right/Col) */}
              <div className="flex flex-col text-slate-800">
                <p className="text-sm">Humidity</p>
                <p className="font-semibold">{weatherMain?.humidity}%</p>
              </div>
            </div>
            {/* Wind (Flex) */}
            <div className="flex w-full gap-2 px-1 py-2 justify-center items-center">
              {/* Logo-Part (Left) */}
              <span>
                <Wind className="text-blue-400" />
              </span>
              {/* Text,Value-Part (Right/Col) */}
              <div className="flex flex-col text-slate-800">
                <p className="text-sm">Wind</p>
                <p className="font-semibold">{data?.wind?.speed} km/h</p>
              </div>
            </div>
            {/* Feels Like (Flex) */}
            <div className="flex w-full gap-2 px-1 py-2 justify-center items-center">
              {/* Logo-Part (Left) */}
              <span>
                <Thermometer className="text-red-400" />
              </span>
              {/* Text,Value-Part (Right/Col) */}
              <div className="flex flex-col text-slate-800">
                <p className="text-sm">Feels Like</p>
                <p className="font-semibold">{weatherMain?.feels_like}</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        "Loading..."
      )}
    </div>
  );
}
