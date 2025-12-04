# Live Weather App (Weather Forecast App)

Real-time weather dashboard built with React, using **useEffect** for API calls and the **OpenWeatherMap API**. Features dynamic city search, loading states, and error handling.

## Features

✅ **Live Weather Data** - Temperature, humidity, wind speed, pressure  
✅ **Dynamic City Search** - Search any city worldwide  
✅ **Loading State** - Animated spinner while fetching  
✅ **Error Handling** - User-friendly error messages  
✅ **useEffect Hook** - Automatic API calls on city change  
✅ **Responsive Design** - Mobile-friendly UI  

## Setup Instructions

### 1. Get Your Free API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to **API Keys** section
4. Copy your API key

### 2. Configure Environment Variable

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your API key:

```
VITE_WEATHER_API_KEY=your_actual_api_key_here
```

⚠️ **Important:** Never commit your `.env` file to Git!

### 3. Install & Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx       # City search input
│   ├── WeatherCard.jsx     # Weather display
│   ├── LoadingSpinner.jsx  # Loading state
│   └── ErrorMessage.jsx    # Error display
├── App.jsx                 # Main app with useEffect
├── main.jsx                # React entry
└── index.css               # Styles
```

## Key Concepts Learned

### useEffect Hook
```jsx
useEffect(() => {
  // Runs when 'city' changes
  fetchWeather()
}, [city])  // Dependency array
```

### API Integration
- Fetch API for HTTP requests
- Async/await for cleaner code
- Error handling with try/catch
- Loading states for UX

### State Management
- `weather` - API response data
- `loading` - Boolean for spinner
- `error` - Error message string
- `city` - Current search term

## API Endpoint Used

```
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
```

## Next Steps

- Add 5-day forecast
- Save recent searches in localStorage
- Add geolocation for current location
- Display hourly forecast
- Add weather alerts

## Troubleshooting

**"City not found"** - Check spelling or try another city  
**API errors** - Verify your API key in `.env`  
**No data showing** - Check browser console for errors  

## Demo

Default city: **London**  
Try searching: New York, Tokyo, Paris, Mumbai, Sydney
