import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WhatshotIcon from '@mui/icons-material/Whatshot';

export default function InfoBox({info}){
    const Initial_URL="https://media.istockphoto.com/id/2165741070/photo/scenic-views-of-mumbai-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=tZV0KNW-nmP5r2HXrAf_f8LS8rZwf3U6sCJWlgXqRVk=";
    
    const HOT_URL="https://images.unsplash.com/photo-1567255418366-adb6f5453ceb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGhvdCUyMHdlYXRoZXIlMjBvZiUyMGNpdHl8ZW58MHx8MHx8fDA%3D";
    const COLD_URL="https://images.unsplash.com/photo-1641732423736-2c9ebb3e8338?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNvbGQlMjB3ZWF0aGVyJTIwb2YlMjBjaXR5fGVufDB8fDB8fHww";
    const RAIN_URL="https://images.unsplash.com/photo-1737303261758-3a47ea17c2e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aGVhdnklMjByYWluJTIwd2VhdGhlciUyMG9mJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D";

    return (
        <div className="InfoBox">
            <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80? RAIN_URL : info.temp>15?HOT_URL:COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
          info.humidity > 80
           ? <ThunderstormIcon/>
           : info.temp>15
           ?<WhatshotIcon/> 
           :<AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temprature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
          <p>MinTemprature = {info.tempMin}</p>
          <p>MaxTemprature = {info.tempMax}</p>
          <p>The weather can be described as <i>{info.weather}</i> and feels Like {info.feelsLike}&deg;C</p>
          
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    )
}