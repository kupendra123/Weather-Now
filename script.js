// === CONFIGURATION (REQUIRED) ===
const api = {
    // ⚠️ IMPORTANT: Replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key
    key: "bda7810027b22a1835e2c27aacc73c0a", 
    base: "https://api.openweathermap.org/data/2.5/"
}
// ==================================

// Get DOM elements
const searchbox = document.querySelector('.search-box');

// Event listener for the 'Enter' key press
searchbox.addEventListener('keypress', setQuery);

function setQuery(evt) {
    // Check if the key pressed is the 'Enter' key
    if (evt.keyCode == 13) {
        getResults(searchbox.value);
    }
}

// Function to fetch weather data
function getResults(query) {
    // Construct the full API URL for current weather data
    // 'units=metric' gives temperature in Celsius
    const apiUrl = `${api.base}weather?q=${query}&units=metric&APPID=${api.key}`;

    fetch(apiUrl)
        .then(response => {
            // Check if the response is successful (status 200)
            if (!response.ok) {
                // If not successful (e.g., 404 city not found), throw an error
                throw new Error('City not found or API issue');
            }
            return response.json();
        })
        .then(displayResults)
        .catch(error => {
            // Handle any errors during fetch or JSON parsing
            console.error('Fetch Error:', error);
            displayError(error.message);
        });
}

// Function to display the fetched weather data
function displayResults(weather) {
    const messageElement = document.getElementById('message');
    // Hide the initial message
    messageElement.style.display = 'none';

    // Update the City and Country
    let city = document.querySelector('.location .city');
    city.innerText = `${weather.name}, ${weather.sys.country}`;

    // Update the Date
    let now = new Date();
    let date = document.querySelector('.location .date');
    date.innerText = dateBuilder(now);

    // Update the Temperature (rounded)
    let temp = document.querySelector('.current .temp');
    temp.innerHTML = `${Math.round(weather.main.temp)}<span>°c</span>`;

    // Update the Weather description
    let weather_el = document.querySelector('.current .weather');
    weather_el.innerText = weather.weather[0].main;

    // Update High/Low temperatures
    let hilow = document.querySelector('.current .hi-low');
    hilow.innerText = `${Math.round(weather.main.temp_min)}°c / ${Math.round(weather.main.temp_max)}°c`;

    // Set dynamic background class
    setDynamicBackground(weather.weather[0].main);
}

// Function to handle and display errors
function displayError(message) {
    const messageElement = document.getElementById('message');
    messageElement.style.display = 'block'; // Show the message element
    messageElement.innerText = `Error: ${message}. Try another city.`;

    // Clear previous data
    document.querySelector('.location .city').innerText = '';
    document.querySelector('.location .date').innerText = '';
    document.querySelector('.current .temp').innerHTML = '<span></span>';
    document.querySelector('.current .weather').innerText = '';
    document.querySelector('.current .hi-low').innerText = '';
}

// Helper function to build the date string
function dateBuilder(d) {
    let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let day = days[d.getDay()];
    let date = d.getDate();
    let month = months[d.getMonth()];
    let year = d.getFullYear();

    return `${day} ${date} ${month} ${year}`;
}

// Helper function to set the app's background style
function setDynamicBackground(weatherCondition) {
    const appWrap = document.querySelector('.app-wrap');
    // Remove all previous classes
    appWrap.className = 'app-wrap'; 

    const condition = weatherCondition.toLowerCase();

    if (condition.includes('clear')) {
        // App will use default background
    } else if (condition.includes('rain') || condition.includes('drizzle')) {
        // App will use default background
    } else if (condition.includes('cloud')) {
        // App will use default background
    } else if (condition.includes('snow')) {
        appWrap.classList.add('cold');
    } else if (condition.includes('thunderstorm')) {
        // App will use default background
    } else {
        // Example for setting a 'warm' or 'cold' class based on other conditions
        // You can refine this by checking temperature data if needed
    }
}