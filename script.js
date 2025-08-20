async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "1b9f3ef292ac803fc0fc8c4d75dec7a0"; // 👈 Replace with your OpenWeatherMap API key
  const resultDiv = document.getElementById("weatherResult");

  if (city === "") {
    resultDiv.innerHTML = "⚠️ Please enter a city name.";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    if (data.cod === 200) {
      resultDiv.innerHTML = `
        <p><strong>${data.name}, ${data.sys.country}</strong></p>
        <p>🌡 Temperature: ${data.main.temp}°C</p>
        <p>☁ Condition: ${data.weather[0].description}</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      `;
    } else {
      resultDiv.innerHTML = "❌ City not found.";
    }
  } catch (error) {
    resultDiv.innerHTML = "⚠️ Error fetching data.";
  }
}