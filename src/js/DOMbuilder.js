import { format } from 'date-fns'

// Helper Function
const loadIcons = async (iconName, iconType) => {
  const { default: svg } = await import(
    /* webpackChunkName: "icons", webpackMode: "lazy-once" */
    `../assets/icons/${iconType}/${iconName}.svg`
  )
  return svg
}
export const updateLoader = (progressWidth) => {
  const loaderFill = document.querySelector('.loading-progress-fill')
  loaderFill.style.width = `${progressWidth}%`
}
const dayProgress = (sunriseSec, sunsetSec, nowSec) => {
  const progress = Math.max(
    0,
    Math.min(100, ((nowSec - sunriseSec) / (sunsetSec - sunriseSec)) * 100),
  )
  return progress
}
export function showErrorPopover(errorHeading, errParaText) {
  const errorPopover = document.getElementById('error-popover')
  const errorHeadingText = document.querySelector('.error-heading')
  const errorParaText = document.querySelector('.error-message')

  errorHeadingText.textContent = `Error: ${errorHeading}`
  errorParaText.textContent = errParaText
  errorPopover.showPopover()
}

// Weather Dashboard DOM creation

export function buildWeatherDashboard(data) {
  const weatherDashBoard = document.querySelector('.weather-dashboard')
  document.body.appendChild(weatherDashBoard)

  weatherDashBoard.innerHTML = ''
  const currentConditions = data.currentConditions

  buildHeroSection(
    weatherDashBoard,
    data.resolvedAddress,
    currentConditions.conditions,
    currentConditions.icon,
    currentConditions.temp,
  )

  buildMetricsSection(
    weatherDashBoard,
    currentConditions.feelslike,
    currentConditions.windspeed,
    currentConditions.humidity,
    currentConditions.precipprob,
  )

  buildWeatherConditionSection(
    weatherDashBoard,
    currentConditions.cloudcover,
    currentConditions.visibility,
    currentConditions.moonphase,
    currentConditions.uvindex,
  )

  buildWeeklyForecastSection(weatherDashBoard, data.days)

  buildSunScheduleSection(
    weatherDashBoard,
    currentConditions.sunrise,
    currentConditions.sunset,
    currentConditions.sunriseEpoch,
    currentConditions.sunsetEpoch,
    currentConditions.datetimeEpoch,
  )
  buildFooter(weatherDashBoard)
}

// DOM Functions for different Sections

async function buildHeroSection(
  dashboard,
  locationName,
  weatherDesc,
  weatherIconName,
  weatherTemperature,
) {
  const heroSection = document.createElement('div')
  heroSection.className = 'hero-section'

  // Hero Meta
  const heroMeta = document.createElement('div')
  heroMeta.className = 'hero-meta'

  const locationContainer = document.createElement('div')
  locationContainer.className = 'location-container'
  locationContainer.innerHTML = await loadIcons('location', 'static')

  const cityName = document.createElement('p')
  cityName.className = 'city-name'
  cityName.textContent = locationName

  const currentDate = document.createElement('p')
  currentDate.textContent = format(new Date(), 'cccc, LLLL d')

  locationContainer.appendChild(cityName)
  heroMeta.append(locationContainer, currentDate)

  // Hero Weather
  const heroWeather = document.createElement('div')
  heroWeather.className = 'hero-weather'

  const weatherCondition = document.createElement('div')
  weatherCondition.className = 'weather-condition'
  weatherCondition.textContent = weatherDesc

  const weatherTempContainer = document.createElement('div')
  weatherTempContainer.className = 'weather-temp-container'

  const weatherIcon = document.createElement('div')
  const weatherTemp = document.createElement('p')
  weatherIcon.className = 'weather-icon'
  weatherTemp.className = 'weather-temp'

  weatherIcon.innerHTML = await loadIcons(weatherIconName, 'animated')
  weatherTemp.textContent = weatherTemperature

  weatherTempContainer.append(weatherIcon, weatherTemp)
  heroWeather.append(weatherCondition, weatherTempContainer)

  // Append Both Sub Sections
  heroSection.append(heroMeta, heroWeather)
  dashboard.appendChild(heroSection)
}

function buildMetricsSection(
  dashboard,
  feelslikeVal,
  windspeedVal,
  humidityVal,
  precipChanceVal,
) {
  const widgetData = [
    {
      widgetName: 'Feels Like',
      widgetVal: feelslikeVal,
    },
    {
      widgetName: 'Windspeed',
      widgetVal: windspeedVal,
    },
    {
      widgetName: 'Humidity',
      widgetVal: humidityVal,
    },
    {
      widgetName: 'Precip Chance',
      widgetVal: `${precipChanceVal}%`,
    },
  ]

  const metricsSection = document.createElement('div')
  metricsSection.className = 'metrics-section'

  // Metrics Widgets Hero
  const metricsWidgetsHero = document.createElement('div')
  metricsWidgetsHero.className = 'metrics-widgets-hero'

  const widgetContainerHeading = document.createElement('p')
  widgetContainerHeading.textContent = 'TODAY OVERVIEW'
  metricsWidgetsHero.appendChild(widgetContainerHeading)

  // Metrics Widget Container
  const metricsWidgetContainer = document.createElement('div')
  metricsWidgetContainer.className = 'metrics-widget-container'

  widgetData.forEach((widget) => {
    const metricWidget = document.createElement('div')
    metricWidget.className = 'metric-widget'

    const widgetHeading = document.createElement('p')
    const widgetValue = document.createElement('p')
    widgetHeading.className = 'widget-heading'
    widgetValue.className = 'widget-value'
    widgetHeading.textContent = widget.widgetName
    widgetValue.textContent = widget.widgetVal

    metricWidget.append(widgetHeading, widgetValue)
    metricsWidgetContainer.appendChild(metricWidget)
  })

  metricsSection.append(metricsWidgetsHero, metricsWidgetContainer)
  dashboard.appendChild(metricsSection)
}

function buildWeatherConditionSection(
  dashboard,
  cloudcoverVal,
  visibilityVal,
  moonPhaseVal,
  uvIndexVal,
) {
  const weatherConditionsSection = document.createElement('div')
  weatherConditionsSection.className = 'weather-conditions-section'

  // Weather Conditions Hero Section
  const conditionsSectionHero = document.createElement('div')
  conditionsSectionHero.className = 'conditions-section-hero'
  const metricsHeading = document.createElement('p')
  metricsHeading.textContent = 'SKY CONDITIONS'

  conditionsSectionHero.appendChild(metricsHeading)

  // Weather Conditions Widgets
  const weatherConditionData = [
    {
      widgetHeading: 'Cloud Cover',
      widgetVal: `${cloudcoverVal}%`,
      widgetIconName: 'cloud-cover',
    },
    {
      widgetHeading: 'Moon Phase',
      // To convert moon phase val into a percentage
      widgetVal: `${Math.round(((1 - Math.cos(2 * Math.PI * moonPhaseVal)) / 2) * 100)}%`,
      widgetIconName: 'moon-phase',
    },
    {
      widgetHeading: 'UV Index',
      widgetVal: uvIndexVal,
      widgetIconName: 'uv-index',
    },
    {
      widgetHeading: 'Visibility',
      widgetVal: `${visibilityVal} km`,
      widgetIconName: 'visibility',
    },
  ]

  const weatherConditionsContainer = document.createElement('div')
  weatherConditionsContainer.className = 'weather-conditions-container'

  weatherConditionData.forEach(async function (widget) {
    const widgetContainer = document.createElement('div')
    widgetContainer.className = 'weather-condition-widget'

    const widgetHero = document.createElement('div')
    widgetHero.className = 'weather-condition-widget-hero'

    const widgetIcon = document.createElement('div')
    widgetIcon.className = 'weather-condition-widget-icon'
    widgetIcon.innerHTML = await loadIcons(widget.widgetIconName, 'static')

    const widgetHeading = document.createElement('div')
    widgetHeading.className = 'weather-condition-widget-heading'
    widgetHeading.textContent = widget.widgetHeading

    widgetHero.append(widgetIcon, widgetHeading)

    const widgetVal = document.createElement('div')
    widgetVal.className = 'weather-condition-widget-value'
    widgetVal.textContent = widget.widgetVal

    widgetContainer.append(widgetHero, widgetVal)
    weatherConditionsContainer.appendChild(widgetContainer)
  })

  weatherConditionsSection.append(
    conditionsSectionHero,
    weatherConditionsContainer,
  )
  dashboard.append(weatherConditionsSection)
}

async function buildWeeklyForecastSection(dashboard, daysArr) {
  const weeklyForecastSection = document.createElement('div')
  weeklyForecastSection.className = 'weekly-forecast-section'

  // Weekly Widget Hero Section
  const weeklyWidgetHero = document.createElement('div')
  weeklyWidgetHero.className = 'weekly-widget-hero'

  const weeklyWidgetsHeading = document.createElement('p')
  weeklyWidgetsHeading.textContent = '7-DAY FORECAST'

  weeklyWidgetHero.appendChild(weeklyWidgetsHeading)

  // Weekly Widgets Container
  const weeklyWidgetsContainer = document.createElement('div')
  weeklyWidgetsContainer.className = 'weekly-widget-container'

  for (let i = 0; i < daysArr.length; i++) {
    if (i === 7) continue
    const widget = daysArr[i]

    const weeklyWidget = document.createElement('div')
    weeklyWidget.className = 'weekly-widget'

    const weekDay = document.createElement('div')
    weekDay.className = 'week-day'
    weekDay.textContent = format(widget.datetime, 'ccc')

    const weatherIcon = document.createElement('div')
    weatherIcon.className = 'weather-icon'
    weatherIcon.innerHTML = await loadIcons(widget.icon, 'static')

    const dayTempVal = document.createElement('div')
    dayTempVal.className = 'day-temp-value'

    const highTemp = document.createElement('p')
    const LowTemp = document.createElement('p')
    highTemp.textContent = widget.tempmax
    LowTemp.textContent = widget.tempmin

    dayTempVal.append(highTemp, LowTemp)
    weeklyWidget.append(weekDay, weatherIcon, dayTempVal)
    weeklyWidgetsContainer.appendChild(weeklyWidget)
  }

  weeklyForecastSection.append(weeklyWidgetHero, weeklyWidgetsContainer)
  dashboard.appendChild(weeklyForecastSection)
}

async function buildSunScheduleSection(
  dashboard,
  sunriseVal,
  sunsetVal,
  sunriseEpoch,
  sunsetEpoch,
  dateTimeEpoch,
) {
  const sunScheduleSection = document.createElement('div')
  sunScheduleSection.className = 'sun-schedule-section'

  // Sun Schedule Hero Section
  const sunScheduleSectionHero = document.createElement('div')
  sunScheduleSectionHero.className = 'sun-schedule-section-hero'

  const sunScheduleHeading = document.createElement('p')
  sunScheduleHeading.textContent = 'SUN SCHEDULE'

  sunScheduleSectionHero.appendChild(sunScheduleHeading)

  // Sun Schedule Details
  const sunScheduleDetails = document.createElement('div')
  sunScheduleDetails.className = 'sun-schedule-details'

  // Sunset & Sunrise Sections
  const sectionsData = [
    {
      sectionName: 'left-section',
      sectionIconName: 'sunrise',
      sectionHeading: 'Sunrise',
      sectionVal: sunsetVal,
    },
    {
      sectionName: 'right-section',
      sectionIconName: 'sunset',
      sectionHeading: 'Sunset',
      sectionVal: sunriseVal,
    },
  ]

  for (const section of sectionsData) {
    const sunScheduleSection = document.createElement('div')
    sunScheduleSection.className = section.sectionName

    const sectionIcon = document.createElement('div')
    sectionIcon.className = 'section-icon'
    sectionIcon.innerHTML = await loadIcons(section.sectionIconName, 'static')

    const sunScheduleText = document.createElement('h1')
    sunScheduleText.className = 'sun-schedule-text'
    sunScheduleText.textContent = section.sectionHeading

    const sunScheduleTime = document.createElement('p')
    sunScheduleTime.className = 'sun-schedule-time'
    sunScheduleTime.textContent = section.sectionVal

    sunScheduleSection.append(sectionIcon, sunScheduleText, sunScheduleTime)
    sunScheduleDetails.appendChild(sunScheduleSection)
  }

  // Sun Schedule Progress Bar Section
  const sunScheduleProgressBar = document.createElement('div')
  sunScheduleProgressBar.style.setProperty(
    '--progress',
    dayProgress(sunriseEpoch, sunsetEpoch, dateTimeEpoch) + '%',
  )
  sunScheduleProgressBar.className = 'sun-schedule-progress-bar'

  const progressFill = document.createElement('div')
  progressFill.className = 'progress-fill'
  const progressIcon = document.createElement('div')
  progressIcon.className = 'progress-icon'
  progressIcon.innerHTML = await loadIcons('sun', 'static')

  sunScheduleProgressBar.append(progressFill, progressIcon)

  // Append
  sunScheduleSection.append(
    sunScheduleSectionHero,
    sunScheduleDetails,
    sunScheduleProgressBar,
  )
  dashboard.appendChild(sunScheduleSection)
}

function buildFooter(dashboard) {
  const footer = document.createElement('div')
  footer.className = 'footer-section'

  const attribution = document.createElement('div')
  attribution.className = 'attribution'
  attribution.textContent = 'Powered by'

  const APIlink = document.createElement('a')
  APIlink.setAttribute('href', 'https://www.visualcrossing.com/')
  APIlink.setAttribute('rel', 'noopener noreferrer')
  APIlink.setAttribute('target', '_blank')
  APIlink.setAttribute('title', 'Weather Crossing')
  APIlink.textContent = 'Visual Crossing Weather'

  // Append
  attribution.appendChild(APIlink)
  footer.appendChild(attribution)
  dashboard.appendChild(footer)
}
