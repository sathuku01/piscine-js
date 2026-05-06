const earthYearSecond = 31557600;
const dogToEarthYear = 7;

const planets = Object.freeze({
    earth:      1.0,
    mercury:    0.2408467,
    venus:      0.61519726,
    mars:       1.8808158,
    jupiter:    11.862615,
    saturn:     29.447498,
    uranus:     84.016846,
    neptune:    164.79132
});

function getPlanetaryYears(planet, seconds) {
    const planetYearInSeconds = earthYearSecond * planets[planet];
    return seconds / planetYearInSeconds;
}

function convertToDogYears(humanYears) {
    return humanYears * dogToEarthYear;
}

function dogYears(planet, ageInSeconds) {
    const humanYearsOnPlanet = getPlanetaryYears(planet, ageInSeconds);
    const dogAge = convertToDogYears(humanYearsOnPlanet);
    
    return Number(dogAge.toFixed(2));
}
