const API_KEY = "85a110551d0096a85c740dc5f2193501";

async function getWeatherForecast() {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=Jakarta&units=metric&appid=${API_KEY}`
    );

    const data = await res.json();

    if (!data.list) {
      throw new Error(data.message || "Invalid API response");
    }

    const daily = {};

    data.list.forEach(item => {
      const date = item.dt_txt.split(" ")[0];
      
      if (!daily[date]) {
        const d = new Date(date);

        let formatted = d.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric"
        });

        formatted = formatted.replace(",", "");

        daily[date] = {
          date: formatted,
          temp: item.main.temp
        };
      }
    });
    
    Object.values(daily)
      .forEach(d => {
        console.log(`${d.date}: ${d.temp.toFixed(2)}°C`);
      });

  } catch (err) {
    console.error("Error fetching weather:", err);
  }
}

getWeatherForecast();