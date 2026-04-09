
interface WeatherData {
  name: string;
  weather: {
    main: string;
    icon: string;
  }[];
  main: {
    temp: number;
  };
}

interface CurrentWeatherProps {
  data: WeatherData | null;
}

const CurrentWeather = ({ data }: CurrentWeatherProps) => {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex  justify-between items-center">
      <div >
        <h2 className="text-xl font-semibold">{data.name}</h2>
        <p className="text-gray-500">{data.weather[0].main}</p>
        <h1 className="text-4xl font-bold mt-2">
          {Math.round(data.main.temp)}°C
        </h1>
      </div>
      <div className="text-6xl"> <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather"
        className="mx-auto"
      /></div>
    </div>
  )
}

export default CurrentWeather