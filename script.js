const cities = [
  { name: "Venezia", lat: 45.4408, lng: 12.3155 },
  { name: "Milano", lat: 45.4642, lng: 9.19 },
  { name: "Aprica", lat: 46.1545, lng: 10.1574 },
  { name: "Roma", lat: 41.9028, lng: 12.4964 },
  { name: "Siracusa", lat: 37.0755, lng: 15.2866 }
];

const list = document.getElementById("cities");

async function getSunset(city) {
  const res = await fetch(`https://api.sunrise-sunset.org/json?lat=${city.lat}&lng=${city.lng}&date=today&formatted=0`);
  const data = await res.json();
  const sunset = new Date(data.results.sunset);
  return sunset.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
}

async function load() {
  for (let city of cities) {
    const li = document.createElement("li");
    li.textContent = `${city.name}: caricamento...`;
    list.appendChild(li);

    try {
      const sunset = await getSunset(city);
      li.textContent = `${city.name}: ${sunset}`;
    } catch (e) {
      li.textContent = `${city.name}: errore dati`;
    }
  }
}

load();