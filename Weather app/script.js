const apiKey = "403cffbb9214a98320f4efd7e6a6830e";

function getWeather() {
    const city = document.getElementById("city").value;

    if (!city) {
        alert("Enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log(data);

        if (data.cod == 200) {

            document.getElementById("weatherResult").innerHTML = `
                <h2>${data.name}</h2>
                <p>🌡 Temperature: ${data.main.temp} °C</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>🌥 Condition: ${data.weather[0].main}</p>
            `;

            document.getElementById("weatherResult").classList.add("show");

        } else {
            document.getElementById("weatherResult").innerHTML = `
                ❌ ${data.message}
            `;
        }
    })
    .catch(error => {
        console.log(error);
    });
}