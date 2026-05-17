"use strict";

const places = [
  {
    name: 'Cordoba, Spain',
    color: 'deeppink',
    coordinates: `37°53'17.43"N 4°46'45.78"W`,
  },
  {
    name: 'Yuanyang County, China',
    color: 'cyan',
    coordinates: `23°09'32.30"N 102°44'41.46"E`,
  },
  {
    name: 'Namib Desert, Namibia',
    color: 'lime',
    coordinates: `24°45'4.19"S 15°16'21.00"E`,
  },
  {
    name: 'Newark, New Jersey, USA',
    color: 'yellow',
    coordinates: `40°44'8.37"N 74°10'20.52"W`,
  },
  {
    name: 'Nishinoshima Island, Japan',
    color: 'lightcoral',
    coordinates: `27°14'50.84"N 140°52'46.04"E`,
  },
  {
    name: 'Lisse, The Netherlands',
    color: 'cornflowerblue',
    coordinates: `52°15'28.55"N 4°33'26.94"E`,
  },
  {
    name: 'Shadegan Lagoon, Iran',
    color: 'firebrick',
    coordinates: `30°39'16.55"N 48°39'14.14"E`,
  },
  {
    name: 'Qinhuangdao, China',
    color: 'seashell',
    coordinates: `39°56'7.3"N 119°36'1.88"E`,
  },
  {
    name: 'Marrakesh, Morocco',
    color: 'orange',
    coordinates: `31°37'46.1"N 7°58'51.9"W`,
  },
  {
    name: 'Los Caracoles Pass, Chile',
    color: 'violet',
    coordinates: `32°49'51.6"S 70°05'22.9"W`,
  },
  {
    name: 'Tucson, Arizona, USA',
    color: 'springgreen',
    coordinates: `32°13'21.38"N 110°58'28.96"W`,
  },
  {
    name: 'Arlit, Niger',
    color: 'blue',
    coordinates: `18°44'20.41"N 7°23'22.12"E`,
  },
  {
    name: 'Black Rock Desert, Nevada, USA',
    color: 'crimson',
    coordinates: `40°54'35.0"N 119°03'26.5"W`,
  },
  {
    name: 'Mount Fuji, Japan',
    color: 'darkviolet',
    coordinates: `35°21'37.0"N 138°43'38.1"E`,
  },
  {
    name: 'Moab, Utah, USA',
    color: 'gold',
    coordinates: `38°34'23.94"N 109°32'59.42"W`,
  },
  {
    name: 'Rio de Janeiro, Brasil',
    color: 'hotpink',
    coordinates: `22°59'13.4"S 43°12'15.9"W`,
  },
  {
    name: 'Killeen, Texas, USA',
    color: 'greenyellow',
    coordinates: `31°07'1.63"N 97°43'40.07"W`,
  },
  {
    name: 'Skafta River, Iceland',
    color: 'mistyrose',
    coordinates: `63°39'47.7"N 17°47'57.9"W`,
  },
  {
    name: 'Almeria, Spain',
    color: 'mediumturquoise',
    coordinates: `36°50'08.7"N 2°27'44.8"W`,
  },
  {
    name: 'Atlanta, Georgia, USA',
    color: 'white',
    coordinates: `33°45'39.0"N 84°23'50.1"W`,
  },
  {
    name: 'Georgetown, California, USA',
    color: 'sandybrown',
    coordinates: `38°54'22.4"N 120°50'23.9"W`,
  },
]

const getLatitude = coordinates => {
  const match = coordinates.match(/(\d+)°(\d+)'([\d.]+)"([NS])/)

  const degrees = Number(match[1])
  const minutes = Number(match[2])
  const seconds = Number(match[3])
  const direction = match[4]

  let latitude = degrees + minutes / 60 + seconds / 3600

  if (direction === 'S') {
    latitude *= -1
  }

  return latitude
}

const sort = () => {
  return [...places].sort(
    (a, b) => getLatitude(b.coordinates) - getLatitude(a.coordinates)
  )
}

export const explore = () => {
  const sortedPlaces = sort()

  sortedPlaces.forEach(place => {
    const section = document.createElement('section')

    const city = place.name
      .split(',')[0]
      .toLowerCase()
      .replaceAll(' ', '-')

    section.style.width = '100vw'
    section.style.height = '100vh'

    section.style.backgroundImage =
      `url('./where-do-we-go_images/${city}.jpg')`

    section.style.backgroundSize = 'cover'
    section.style.backgroundPosition = 'center'
    section.style.backgroundRepeat = 'no-repeat'

    document.body.append(section)
  })

  const location = document.createElement('a')

  location.classList.add('location')
  location.target = '_blank'

  document.body.append(location)

  const direction = document.createElement('div')

  direction.classList.add('direction')

  document.body.append(direction)

  const updateLocation = () => {
    const index = Math.round(window.scrollY / window.innerHeight)

    const place = sortedPlaces[index]

    if (!place) return

    location.textContent =
      `${place.name}\n${place.coordinates}`

    location.href =
      `https://www.google.com/maps/place/${place.coordinates}`

    location.style.color = place.color
  }

  updateLocation()

  let previousScroll = 0

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY

    direction.textContent =
      currentScroll > previousScroll ? 'S' : 'N'

    previousScroll = currentScroll

    updateLocation()
  })
}

explore()