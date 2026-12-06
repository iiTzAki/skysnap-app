import '../css/styles.css'
import { buildWeatherDashboard, showErrorPopover } from './DOMbuilder.js'
import { fetchWeatherAPI, processWeatherData } from './weatherApi.js'

// Helper Functions
let currentLocation = null
const toggleBodyTheme = (weatherType) => {
  const body = document.querySelector('body')
  body.className = ''
  body.classList.toggle(weatherType)
}

async function loadWeather() {
  if (currentLocation === null) return

  const unitMetric = document.querySelector('.unit-toggle')
  try {
    const fetchWeather = await fetchWeatherAPI(
      currentLocation,
      unitMetric.dataset.unit,
    )
    const processData = processWeatherData(fetchWeather)
    // Toggle Body Color & Build DashBoard
    toggleBodyTheme(processData.currentConditions.icon)
    buildWeatherDashboard(processData)
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      showErrorPopover(
        'Invalid Location',
        "Couldn't find that location. Check the spelling and try again.",
      )
    } else {
      showErrorPopover(
        'Fetch Error',
        'Error fetching weather data. Please try again.',
      )
    }
  }
}

function init() {
  // Grab Elements
  const locationForm = document.getElementById('location-form')
  const unitToggleBtn = document.querySelector('.unit-toggle')
  const errorPopover = document.getElementById('error-popover')
  const closePopoverBtn = document.querySelector('.close-popover-btn')

  // Location Form Listener
  locationForm.addEventListener('submit', async function (e) {
    e.preventDefault()
    const locationInput = document.querySelector('input[name="user-location"]')
    currentLocation = locationInput.value
    loadWeather()
  })

  unitToggleBtn.addEventListener('click', function () {
    unitToggleBtn.textContent = unitToggleBtn.textContent === '°F' ? '°C' : '°F'
    unitToggleBtn.dataset.unit =
      unitToggleBtn.dataset.unit === 'uk' ? 'us' : 'uk'
    loadWeather()
  })

  // Popover Listener
  closePopoverBtn.addEventListener('click', () => {
    errorPopover.hidePopover()
  })
}

init()
