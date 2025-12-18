// Place Finder - Main App
const API_KEY = "AIzaSyAxvUX16Q_pYM_i1g_KkGdnNyE0fcnM1CY";

// DOM Elements
const elements = {
  searchBtn: document.getElementById("searchBtn"),
  savedBtn: document.getElementById("savedBtn"),
  placeType: document.getElementById("placeType"),
  cardsContainer: document.getElementById("cardsContainer"),
  emptyState: document.getElementById("emptyState"),
  count: document.getElementById("count"),
};

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  elements.searchBtn.addEventListener("click", search);
  elements.savedBtn.addEventListener("click", showSaved);
  updateSavedCount();
});

// Search function
function search() {
  const type = elements.placeType.value;
  
  // Get location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchPlaces(pos.coords.latitude, pos.coords.longitude, type),
      () => fetchPlaces(40.7128, -74.0060, type) // Fallback to NYC
    );
  } else {
    fetchPlaces(40.7128, -74.0060, type); // Default to NYC
  }

  showLoading();
}

// Fetch places from API
async function fetchPlaces(lat, lng, type) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=1500&type=${type}&key=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      displayResults(data.results);
    } else {
      showEmpty("No places found in this area. Try another category!");
    }
  } catch (error) {
    console.error("Error:", error);
    showEmpty("Error fetching data. Please try again!");
  }
}

// Display results
function displayResults(places) {
  elements.cardsContainer.innerHTML = "";
  elements.emptyState.style.display = "none";

  places.forEach((place) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.id = place.place_id;
    card.dataset.name = place.name;

    // Get real image or fallback
    let imageUrl = "https://via.placeholder.com/280x180?text=No+Image";
    if (place.photos && place.photos[0]?.photo_reference) {
      imageUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=280&photoreference=${place.photos[0].photo_reference}&key=${API_KEY}`;
    }

    const rating = place.rating || "N/A";
    const vicinity = place.vicinity || "Location nearby";

    card.innerHTML = `
      <div class="card-image">
        <img src="${imageUrl}" alt="${place.name}" style="width:100%;height:100%;object-fit:cover;">
      </div>
      <div class="card-content">
        <h3>${place.name}</h3>
        <p class="card-rating">⭐ ${rating}/5</p>
        <p>${vicinity}</p>
        <div class="card-actions">
          <button class="card-btn save-btn" onclick="savePlace('${place.place_id}', '${place.name.replace(/'/g, "\\'")}')">
            <i class="fas fa-heart"></i> Save
          </button>
          <button class="card-btn remove-btn" onclick="removeCard(this)">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `;

    elements.cardsContainer.appendChild(card);
  });
}

// Show empty state
function showEmpty(message) {
  elements.cardsContainer.innerHTML = "";
  elements.emptyState.style.display = "flex";
  elements.emptyState.innerHTML = `
    <i class="fas fa-compass"></i>
    <p>${message}</p>
  `;
}

// Save place
function savePlace(id, name) {
  let saved = JSON.parse(localStorage.getItem("saved") || "[]");
  
  if (!saved.find((p) => p.id === id)) {
    saved.push({ id, name, date: new Date().toLocaleDateString() });
    localStorage.setItem("saved", JSON.stringify(saved));
    updateSavedCount();
    showNotification(`✓ ${name} saved!`);
  } else {
    showNotification("Already saved!");
  }
}

// Show saved places
function showSaved() {
  const saved = JSON.parse(localStorage.getItem("saved") || "[]");

  elements.cardsContainer.innerHTML = "";

  if (saved.length === 0) {
    elements.emptyState.style.display = "flex";
    elements.emptyState.innerHTML = `
      <i class="fas fa-heart-broken"></i>
      <p>No saved places yet</p>
    `;
    return;
  }

  elements.emptyState.style.display = "none";

  saved.forEach((place) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-image" style="background: linear-gradient(135deg, #667eea, #764ba2);">
        <i class="fas fa-location-dot" style="font-size:3rem;color:white;display:flex;align-items:center;justify-content:center;height:100%;"></i>
      </div>
      <div class="card-content">
        <h3>${place.name}</h3>
        <p>Saved: ${place.date}</p>
        <div class="card-actions">
          <button class="card-btn remove-btn" onclick="deleteSaved('${place.id}')">
            <i class="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
    `;

    elements.cardsContainer.appendChild(card);
  });
}

// Delete saved place
function deleteSaved(id) {
  let saved = JSON.parse(localStorage.getItem("saved") || "[]");
  saved = saved.filter((p) => p.id !== id);
  localStorage.setItem("saved", JSON.stringify(saved));
  updateSavedCount();
  showNotification("Deleted!");
  showSaved();
}

// Remove card
function removeCard(btn) {
  btn.closest(".card").remove();
}

// Update saved count
function updateSavedCount() {
  const saved = JSON.parse(localStorage.getItem("saved") || "[]");
  elements.count.textContent = saved.length;
}

// Show loading
function showLoading() {
  elements.cardsContainer.innerHTML = `
    <div style="grid-column:1/-1;text-align:center;padding:3rem;">
      <i class="fas fa-spinner fa-spin" style="font-size:2rem;color:#667eea;"></i>
      <p style="margin-top:1rem;color:#718096;">Finding places...</p>
    </div>
  `;
  elements.emptyState.style.display = "none";
}

// Show notification
function showNotification(message) {
  const notif = document.createElement("div");
  notif.style.cssText = `
    position:fixed;
    bottom:20px;
    right:20px;
    background:linear-gradient(135deg, #667eea, #764ba2);
    color:white;
    padding:1rem 1.5rem;
    border-radius:12px;
    box-shadow:0 10px 30px rgba(0,0,0,0.1);
    z-index:1000;
    animation:slideUp 0.3s ease;
  `;
  notif.textContent = message;
  document.body.appendChild(notif);

  setTimeout(() => notif.remove(), 2000);
}
