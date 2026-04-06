import axios from "axios";


const API_KEY  = import.meta.env.VITE_WEATHER_API_KEY as string;

export const getWeather = (city:string)=>{
    return axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);
};

export const getForecast = (city:string)=>{
    return axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
);
};