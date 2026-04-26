//javascript code

// import style from './style.css';
import './style.css';


//declaring variables
const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherResult = document.getElementById('weatherResult');
const status = document.getElementById('status');

//function to fetch icons
function getIconName(condition) {
    if (condition.includes('clear')) return 'clear.png';
    if (condition.includes('rain')) return 'rainy.png';
    if (condition.includes('cloud')) return 'cloudy.png';
    if (condition.includes('snow')) return 'snow.png';
    return 'default.png';
}

async function loadIcons(name) {
    try {
        const icon = await import (`./assets/icons/${name}`);
        return icon.default;
    }
    catch (error) {
        console.error('Error loading icon:', error);
        return null;
    }
}

//function to fetch weather data
const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

const apiKey = "MHR7GYB3HUXH6JJDDQPZGR3ZB";

async function getWeather() {
    const location = cityInput.value.trim();
        if (!location) {
            status.textContent = 'Please enter a city name.';
            return;
        }
    status.textContent = 'Fetching weather data...';
    weatherResult.textContent = '';
    try {
        const response = await fetch(`${url}${location}?key=${apiKey}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log(data);

        if (!data.days || data.days.length === 0) {
            weatherResult.textContent = 'No weather data available for this location.';
            return;
        }
        
        const table = document.createElement('table');
        const headerRow = document.createElement('tr');
        ['Date', 'Max-Temperature','Min-Temperature','Condition','Weather'].forEach(headerText => {
            const th = document.createElement('th');
            th.textContent = headerText;
            headerRow.appendChild(th);
        }); 
        table.appendChild(headerRow);
        weatherResult.appendChild(table);

        for (const day of data.days) {
            const row = document.createElement('tr');
            const condition = day.conditions.toLowerCase() || '';
            const iconName = getIconName(condition);
            const iconUrl = await loadIcons(iconName);

            [day.datetime, day.tempmax, day.tempmin, condition].forEach(cellData => {
                const td = document.createElement('td');
                td.textContent = cellData;
                row.appendChild(td);
            });


            const weatherCell = document.createElement('td');
            try {
                const img = document.createElement('img');
                img.src = iconUrl;
                img.alt = condition;
                img.width = 32;
                img.height = 32;
                weatherCell.appendChild(img);

            } catch (error) {
                console.error('Error displaying icon:', error);
                weatherCell.textContent = condition;
            }
            row.appendChild(weatherCell);
            table.appendChild(row);
        }




        // data.days.forEach(day => {
        //     const row = document.createElement('tr');
        //     [day.datetime, day.tempmax, day.tempmin].forEach(cellData => {
        //         const td = document.createElement('td');
        //         td.textContent = cellData;
        //         row.appendChild(td);
        //     });
        //     table.appendChild(row);
        // });
        status.textContent = 'Weather data fetched successfully.';


    }
    catch (error) {
        console.error('Error fetching weather data:', error);
        status.textContent = 'Error fetching weather data. Please try again later.';
    }
}

getWeatherBtn.addEventListener('click', getWeather);
