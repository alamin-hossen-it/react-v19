// import React, { useState } from 'react'

// const Weather = () => {
//     const [city, setCity] = useState('')
//     const [weather, setWeather] = useState(null)
//     console.log(weather)

//     const searchWeather  = async ()=>{
//   try {
//       const res = await  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=97fb073bb78568edd3363aad255f3171`)
//       const jsonData = await res.json()
//       setWeather(jsonData)
//   } catch (error) {
//     console.log(error)
//   }

//     }

//   return (
//     <div className='min-h-[90vh] bg-blue-100 flex flex-col items-center justify-center'>
//         <div className='max-w-lg w-ful bg-white shadow-lg rounded-lg p-6'>
//             <h1 className='text-3xl font-bold text-center mb-4'>Weather App</h1>
//             <input onChange={(e)=>setCity(e.target.value)} value={city} type="text" placeholder='Enter City Name' className='p-2 border border-gray-300 rounded-md w-full mb-4' />

//             <button onClick={searchWeather}  className='w-full bg-blue-500 py-2 px-3 font-bold border rounded-md cursor-pointer text-white'>Inquery</button>

//          { weather && weather.main ? <div className='text-center'>
//             <h1 className='font-bold text-2xl mt-5'>{weather.name}</h1>
//              <p>{weather.weather[0].description}</p>
//             <p className='text-3xl font-bold'>{weather.main.temp}</p>
//             <div className='mt-4'>
//                <p>Humidity:{weather.main.humidity}</p>
//                <p>Wind Speed:{weather.wind.speed}</p>
//             </div>
//            </div> : <p className='text-sm mt-2 text-center text-gray-400'>Please Enter a city name to see weather</p>}
//         </div>

//     </div>
//   )
// }

// export default Weather

// // api key = 97fb073bb78568edd3363aad255f3171

// import React, { useState } from 'react'

// const Weather = () => {
//   const [city, setCity] = useState('')
//   const [weather, setWeather] = useState(null)

//   const searchWeather = async () => {
//     try {
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=97fb073bb78568edd3363aad255f3171&units=metric`
//       )
//       const jsonData = await res.json()
//       setWeather(jsonData)
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <div className='min-h-[90vh] bg-blue-100 flex flex-col items-center justify-center'>
//       <div className='max-w-lg w-full bg-white shadow-lg rounded-lg p-6'>
//         <h1 className='text-3xl font-bold text-center mb-4'>Weather App</h1>
//         <input
//           onChange={(e) => setCity(e.target.value)}
//           value={city}
//           type='text'
//           placeholder='Enter City Name'
//           className='p-2 border border-gray-300 rounded-md w-full mb-4'
//         />

//         <button
//           onClick={searchWeather}
//           className='w-full bg-blue-500 py-2 px-3 font-bold border rounded-md cursor-pointer text-white'
//         >
//           Inquiry
//         </button>

//         {/* ✅ Weather data render only if available */}
//         {weather && weather.main ? (
//           <div className='text-center'>
//             <h1 className='font-bold text-2xl mt-5'>{weather.name}</h1>
//             <p>{weather.weather[0].description}</p>
//             <p className='text-3xl font-bold'>{weather.main.temp} °C</p>
//             <div className='mt-4'>
//               <p>Humidity: {weather.main.humidity}%</p>
//               <p>Wind Speed: {weather.wind.speed} m/s</p>
//             </div>
//           </div>
//         ) : (
//           <p className='text-center mt-5 text-gray-500'>Enter a city to check weather</p>
//         )}
//       </div>
//     </div>
//   )
// }

// export default Weather

import React, { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isValidCity = (name) => {
    const cityRegex = /^[a-zA-Z\s-]+$/;
    return cityRegex.test(name.trim());
  };

  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    if (!isValidCity(city)) {
      setError("City name must contain only letters.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=97fb073bb78568edd3363aad255f3171&units=metric`
      );
      const data = await res.json();

      if (res.ok) {
        setWeather(data);
        setCity('')
        setError(null);
      } else {
        setError(data.message || "City not found.");
        setWeather(null);
      }
    } catch (err) {
      setError(err, "Something went wrong. Please try again later.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] bg-blue-100 flex flex-col items-center justify-center">
      <div className="max-w-lg w-full bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-4">Weather App</h1>

        <input
          onChange={(e) => setCity(e.target.value)}
          value={city}
          type="text"
          placeholder="Enter City Name"
          className="p-2 border border-gray-300 rounded-md w-full mb-4"
        />

        <button
          onClick={searchWeather}
          className="w-full bg-blue-500 py-2 px-3 font-bold border rounded-md cursor-pointer text-white"
        >
          Inquiry
        </button>

        {/* initial text for user */}
        {!weather && (
          <h1 className="text-sm text-gray-400 text-center mt-4">
            Enter a city to see weather details
          </h1>
        )}

        {/* Loading Indicator */}
        {loading && (
          <p className="text-center text-blue-500 mt-4 font-medium">
            Loading...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="text-center text-red-500 mt-4 font-semibold">
            ⚠️ {error}
          </p>
        )}

        {/* Weather Info */}
        {weather && weather.main && (
          <div className="text-center">
            <h1 className="font-bold text-2xl mt-5">{weather.name}</h1>
            <p className="capitalize">{weather.weather[0].description}</p>
            <p className="text-3xl font-bold">{weather.main.temp} °C</p>
            <div className="mt-4">
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind Speed: {weather.wind.speed} m/s</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
