async function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = "b7e6393a1e19da5a0e0160642dd79d2a";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();

    if (data.cod == 200) {
        document.getElementById("weather").innerHTML =
        "Temperature: " +
        data.main.temp +
        " °C";
    }
    else {
        document.getElementById("weather").innerHTML =
        "City not found";
    }
}