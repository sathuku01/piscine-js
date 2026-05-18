"use strict";

function explore() {
  // Sort places from North to South
  const orderedPlaces = [...places].sort(compareCoordinates);

  // Create compass direction indicator
  const direction = createDirection();

  // Create location indicator
  const location = createLocation(orderedPlaces[0]);

  // Create fullscreen sections
  createSections(orderedPlaces);

  // Track scroll direction
  let previousScroll = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    // Update compass direction
    direction.textContent = currentScroll > previousScroll ? "S" : "N";

    previousScroll = currentScroll;

    // Detect section currently at center of viewport
    const center = window.scrollY + window.innerHeight / 2;

    const index = Math.floor(center / window.innerHeight);

    const currentPlace = orderedPlaces[index];

    if (currentPlace) {
      updateLocation(location, currentPlace);
    }
  });
}

// Sort by latitude (North to South)
function compareCoordinates(a, b) {
  return getLatitude(b.coordinates) - getLatitude(a.coordinates);
}

// Convert DMS coordinates into decimal latitude
function getLatitude(coordinates) {
  const match = coordinates.match(
    /(\d+)°\s*(\d+)'?\s*(\d+)?"?\s*([NS])/,
  );

  const degrees = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  const direction = match[4];

  let latitude = degrees + minutes / 60 + seconds / 3600;

  if (direction === "S") {
    latitude *= -1;
  }

  return latitude;
}

// Create compass indicator
function createDirection() {
  const div = document.createElement("div");

  div.className = "direction";
  div.textContent = "N";

  document.body.append(div);

  return div;
}

// Create location indicator
function createLocation(place) {
  const anchor = document.createElement("a");

  anchor.className = "location";

  updateLocation(anchor, place);

  anchor.target = "_blank";

  document.body.append(anchor);

  return anchor;
}

// Update location information
function updateLocation(anchor, place) {
  anchor.innerHTML = `${place.name}\n${place.coordinates}`;

  anchor.style.color = place.color;

  anchor.href = `https://www.google.com/maps?q=${place.coordinates}`;
}

// Create fullscreen sections
function createSections(places) {
  places.forEach(place => {
    const section = document.createElement("section");

    const imageName = place.name
      .toLowerCase()
      .split(",")[0]
      .replaceAll(" ", "-");

    section.style.background = `url("./where-do-we-go_images/${imageName}.jpg")`;

    document.body.append(section);
  });
}