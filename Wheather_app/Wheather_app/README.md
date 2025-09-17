<<<<<<< HEAD
# whether-app
🌦️ Weather App – A simple and interactive application that provides real-time weather updates for any city using live API data. The app displays temperature, humidity, wind speed, and conditions with a clean UI for quick access.
=======
# Weather App

A fully functional weather application built with HTML, CSS, and JavaScript that provides real-time weather information and 5-day forecasts.

## Features

- **Real-time Weather Data**: Get current weather conditions for any city
- **5-Day Forecast**: View weather predictions for the next 5 days
- **Geolocation Support**: Automatically detect your location
- **Search Functionality**: Search weather by city name
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Error Handling**: Graceful handling of network errors and invalid inputs
- **Local Storage**: Remembers your last searched city

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (ES6+)**: Async/await, fetch API, modern DOM manipulation
- **OpenWeatherMap API**: Reliable weather data source
- **Font Awesome**: Beautiful icons
- **Responsive Design**: Mobile-first approach

## How to Use

1. **Search by City**: Type a city name in the search box and click search or press Enter
2. **Use Geolocation**: Click the location button to get weather for your current location
3. **View Details**: See temperature, humidity, wind speed, pressure, and visibility
4. **Check Forecast**: Scroll down to see the 5-day weather forecast

## API Configuration

The app uses OpenWeatherMap's free API. The API key is already included in the script, but you can replace it with your own if needed:

```javascript
const API_KEY = 'your-api-key-here';
```

## File Structure

```
weather-app/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md          # This documentation
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Local Development

1. Clone or download the files
2. Open `index.html` in your web browser
3. No server setup required - runs directly in browser

## API Limits

The free OpenWeatherMap API allows:
- 60 calls per minute
- 1,000,000 calls per month

## Error Handling

The app handles various error scenarios:
- City not found
- Network connectivity issues
- Geolocation permission denied
- API rate limits exceeded

## Future Enhancements

- Weather maps integration
- Multiple location bookmarks
- Weather alerts and notifications
- Historical weather data
- Weather comparison between cities
- Dark mode toggle
- Temperature unit conversion (Celsius/Fahrenheit)

## License

This project is open source and available under the MIT License.
>>>>>>> b1c3c2b (Initial commit)
