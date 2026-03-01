const map = L.map("map").setView([11.0, 78.6], 7);

// Use realistic terrain-style Mapbox layer
L.tileLayer(
  "https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/tiles/{z}/{x}/{y}?access_token=pk.eyJ1IjoiaGFyc2hpdGhhdHMiLCJhIjoiY21obWFwZGt4MjllNjJqcXQ2N2oxMHd2dyJ9.93rQF2rOBS-PYUn-9PxpGA",
  { tileSize: 512, zoomOffset: -1 }
).addTo(map);

let blueLine, greenLine, startMarker, endMarker;

const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");

// Fill dropdowns
Object.keys(cityCoords).forEach(city => {
  startSelect.innerHTML += `<option>${city}</option>`;
  endSelect.innerHTML += `<option>${city}</option>`;
});

// Button handler
document.getElementById("findRoute").addEventListener("click", () => {
  const startCity = startSelect.value;
  const endCity = endSelect.value;

  if (startCity === endCity) {
    alert("Please select two different cities!");
    return;
  }
  findRoutes(startCity, endCity);
});

async function findRoutes(startCity, endCity) {
  const start = cityCoords[startCity];
  const end = cityCoords[endCity];
  const token = "pk.eyJ1IjoiaGFyc2hpdGhhdHMiLCJhIjoiY21obWFwZGt4MjllNjJqcXQ2N2oxMHd2dyJ9.93rQF2rOBS-PYUn-9PxpGA";

  try {
    // Shortest (Real) route
    const url1 = `https://api.mapbox.com/directions/v5/mapbox/driving/${start[1]},${start[0]};${end[1]},${end[0]}?geometries=geojson&overview=full&access_token=${token}`;
    const res1 = await fetch(url1);
    const data1 = await res1.json();
    const route1 = data1.routes[0];
    const coords1 = route1.geometry.coordinates.map(([lon, lat]) => [lat, lon]);

    // Eco route (traffic-optimized)
    const url2 = `https://api.mapbox.com/directions/v5/mapbox/driving-traffic/${start[1]},${start[0]};${end[1]},${end[0]}?geometries=geojson&overview=full&access_token=${token}`;
    const res2 = await fetch(url2);
    const data2 = await res2.json();
    const route2 = data2.routes[0];
    const coords2 = route2.geometry.coordinates.map(([lon, lat]) => [lat, lon]);

    // Clear old layers
    [blueLine, greenLine, startMarker, endMarker].forEach(layer => {
      if (layer) map.removeLayer(layer);
    });

    // Add markers
    startMarker = L.marker(start).addTo(map).bindPopup(`<b>${startCity}</b>`).openPopup();
    endMarker = L.marker(end).addTo(map).bindPopup(`<b>${endCity}</b>`);

    // Add routes
    blueLine = L.polyline(coords1, { color: "blue", weight: 5 }).addTo(map);
    greenLine = L.polyline(coords2, { color: "green", weight: 5, dashArray: "8 6" }).addTo(map);

    // Fit map
    const group = new L.featureGroup([blueLine, greenLine]);
    map.fitBounds(group.getBounds(), { padding: [40, 40] });

    // CO₂ calculation
    const co2Blue = (route1.distance / 1000 * 0.15).toFixed(2);
    const co2Green = (route2.distance / 1000 * 0.10).toFixed(2);
    const saved = (co2Blue - co2Green).toFixed(2);

    // Display info
    document.getElementById("results").innerHTML = `
      <p><b style="color:blue;">Pollution Route:</b> ${startCity} → ${endCity}<br>
      Distance: ${(route1.distance / 1000).toFixed(2)} km<br>
      Time: ${(route1.duration / 3600).toFixed(2)} hr<br>
      CO₂: ${co2Blue} kg</p>

      <p><b style="color:green;">Eco Route:</b> ${startCity} → ${endCity}<br>
      Distance: ${(route2.distance / 1000).toFixed(2)} km<br>
      Time: ${(route2.duration / 3600).toFixed(2)} hr<br>
      CO₂: ${co2Green} kg<br>
      <b>Saved:</b> ${saved} kg 🌿</p>
    `;
  } catch (error) {
    console.error("Error loading route:", error);
    alert("Error fetching route. Please check your internet or API key.");
  }
}
