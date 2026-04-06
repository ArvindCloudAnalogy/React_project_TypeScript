interface ForecastItem {
  dt_txt: string;
  main: {
    temp: number;
  };
  weather: {
    icon: string;
  }[];
}

interface ForecastProps {
  data: ForecastItem[];
}

const Forecast = ({ data }: ForecastProps) => {
  return (
    <div className="grid grid-cols-5 gap-4">
      {data
        .filter((_, index) => index % 8 === 0)
        .slice(0, 5)
        .map((item, i) => {
          const date = new Date(item.dt_txt);
          const day = date.toLocaleDateString("en-US", {
            weekday: "short",
          });

          const icon = item.weather?.[0]?.icon;

          return (
            <div key={i} className="bg-white rounded-2xl shadow p-4 text-center">
              <p className="text-gray-500">{day}</p>

              {icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                  alt="Weather icon"
                  className="mx-auto"
                />
              )}

              <p className="font-semibold">
                {Math.round(item.main.temp)}°C
              </p>
            </div>
          );
        })}
    </div>
  );
};

export default Forecast;