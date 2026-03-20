async function getweather() {
    const city = document.querySelector("#textInput").value;
    const apikey = "9e586adff091cf1c3eec771bc0f9b2c1";

    if (!city) {
        document.getElementById("searchResult").innerHTML = '<p>Please Enter City Name</p>';
        return;
    }

const weatherurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

    try {
        const response = await fetch(weatherurl);
        const data = await response.json();

    if (data.cod !== 200) {
    document.getElementById("searchResult").innerHTML = `<p>${data.message}</p>`;
        return;
        }

        const iconCode = data.weather[0].icon;
        const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById("searchResult").innerHTML = `
            <div class="box1">
                <img src="${iconURL}" alt="${data.weather[0].description}">
                <span>${data.name}</span>
            </div>
            <div class="box">
                <img src="/temp1.png">
                <span>${data.main.temp} °C</span>
            </div>
            <div class="box">
                <img src="/wind1.png">
                <span>Wind Speed : ${data.wind.speed} m/s</span>
            </div>
            <div class="box">
                <img src="/weather1.png">
                <span>Weather : ${data.weather[0].description}</span>
            </div>
        `;

    }catch (error) {
    document.getElementById("searchResult").innerHTML = `<p>Error fetching data</p>`;
    }
}