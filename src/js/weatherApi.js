export async function fetchWeatherAPI(location, unitMetric) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location.trim())}/next7days?unitGroup=${unitMetric.trim()}&elements=conditions%2Cdatetime%2CdatetimeEpoch%2CsunsetEpoch%2CsunriseEpoch%2Cdescription%2Cfeelslike%2Chumidity%2Cicon%2Cname%2Cmoonphase%2Ccloudcover%2Cprecipprob%2CresolvedAddress%2Csunrise%2Csunset%2Ctemp%2Ctempmax%2Ctempmin%2Cuvindex%2Cvisibility%2Cwindspeed&include=days%2Ccurrent&contentType=json`
    const response = await fetch(url)
    if (!response.ok) {
      const err = new Error(`HTTP Request Error: ${response.status}`)
      err.status = response.status
      throw err
    }
    return await response.json()
  } catch (error) {
    console.error('Weather API failure', error)
    throw error
  }
}

export function processWeatherData(data) {
  const acceptList = [
    // List of Items we need in our response API object
    'currentConditions',
    'days',
    'resolvedAddress',
  ]

  const filteredData = Object.fromEntries(
    Object.entries(data)
      .filter(([key]) => acceptList.includes(key))
      .map(([key, value]) => {
        return [key, value]
      }),
  )
  return filteredData
}
