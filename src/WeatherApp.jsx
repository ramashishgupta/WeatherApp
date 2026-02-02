import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import "./SearchBox.css"
import { useState } from "react"

export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"Delhi",
        feelsLike: 33.3,
        humidity: 3,
        temp: 36.19,
        tempMax: 36.19,
        tempMin: 36.19,
        weather : "haze",
    });

    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    };


    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App </h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}  