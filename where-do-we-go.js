"use strict";

const places = [
  // ... your places array unchanged
]

export const explore = () => {
  const sortedPlaces = sort()
  const body = document.body

  sortedPlaces.forEach(place => {
    const section = document.createElement('section')

    const city = place.name
      .split(',')[0]
      .toLowerCase()
      .replaceAll(' ', '-')

    section.style.backgroundImage =
      `url('./where-do-we-go_images/${city}.jpg')`

    section.style.backgroundSize = 'cover'
    section.style.backgroundPosition = 'center'

    body.append(section)
  })

  const locationIndicator = document.createElement('a')
  locationIndicator.classList.add('location')
  body.append(locationIndicator)

  const compass = document.createElement('div')
  compass.classList.add('direction')
  body.append(compass)

  const updateLocation = () => {
    const index = Math.round(window.scrollY / window.innerHeight)
    const place = sortedPlaces[index]

    if (!place) return

    locationIndicator.textContent =
      `${place.name}\n${place.coordinates}`

    locationIndicator.href =
      `https://www.google.com/maps/place/${place.coordinates}`

    locationIndicator.style.color = place.color
    locationIndicator.target = '_blank'
  }

  updateLocation()

  let oldScroll = 0

  document.addEventListener('scroll', () => {
    const newScroll = window.scrollY

    compass.textContent = newScroll > oldScroll ? 'S' : 'N'

    oldScroll = newScroll

    updateLocation()
  })
}

const getLatitude = coordinates => {
  const match = coordinates.match(/(\d+)°(\d+)'([\d.]+)"([NS])/)

  const degrees = Number(match[1])
  const minutes = Number(match[2])
  const seconds = Number(match[3])
  const direction = match[4]

  let latitude = degrees + minutes / 60 + seconds / 3600

  if (direction === 'S') latitude *= -1

  return latitude
}

const sort = () => {
  return [...places].sort(
    (a, b) => getLatitude(b.coordinates) - getLatitude(a.coordinates)
  )
}