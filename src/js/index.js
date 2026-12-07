import '../css/styles.css'
import { buildWeatherDashboard } from './DOMbuilder.js'
import { fetchWeatherAPI, processWeatherData } from './weatherApi.js'
import {
  toggleBodyTheme,
  delay,
  showErrorPopover,
  updateLoader,
} from './uiEffects.js'

// Helper Functions
let currentLocation = null
const loader = document.getElementById('loading-progress-bar-dialog')
const validateSearchBar = (locationInput) => {
  const trimmed = locationInput.value.trim()
  locationInput.value = trimmed

  if (!locationInput.validity.valid) {
    if (locationInput.validity.patternMismatch) {
      showErrorPopover(
        'Invalid Format',
        'Use the format "City, Country" (e.g., Viborg, Denmark).',
      )
      return false
    } else if (locationInput.validity.valueMissing) {
      showErrorPopover('Location Required', 'Please fill up the field.')
      return false
    }
  }
  return true
}

async function loadWeather() {
  if (currentLocation === null) return

  const unitMetric = document.querySelector('.unit-toggle')
  try {
    updateLoader(50)
    const fetchWeather = await fetchWeatherAPI(
      currentLocation,
      unitMetric.dataset.unit,
    )
    const processData = processWeatherData(fetchWeather)

    toggleBodyTheme(processData.days[0].icon)

    // Updates loader progress
    updateLoader(100)
    await delay(200)

    buildWeatherDashboard(processData, unitMetric.dataset.unit)
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      showErrorPopover(
        'Invalid Location',
        "Couldn't find that location. Check the spelling and try again.",
      )
    } else {
      showErrorPopover(
        'Fetch Error',
        `Error fetching weather data. Please try again. ${error.status}`,
      )
    }
  } finally {
    // Closes the loader
    loader.close()
    updateLoader(0)
  }
}

function init() {
  // Grab Elements
  const locationForm = document.getElementById('location-form')
  const unitToggleBtn = document.querySelector('.unit-toggle')

  // Location Form Listener
  locationForm.addEventListener('submit', async function (e) {
    e.preventDefault()

    const locationInput = document.querySelector('input[name="user-location"]')
    const result = validateSearchBar(locationInput)
    if (!result) return

    loader.showModal()
    currentLocation = locationInput.value
    loadWeather()
  })

  unitToggleBtn.addEventListener('click', function () {
    unitToggleBtn.textContent = unitToggleBtn.textContent === '°F' ? '°C' : '°F'
    unitToggleBtn.dataset.unit =
      unitToggleBtn.dataset.unit === 'uk' ? 'us' : 'uk'
    loadWeather()
  })
}

init()
