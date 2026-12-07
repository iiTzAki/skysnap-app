export const toggleBodyTheme = (weatherType) => {
  const body = document.querySelector('body')
  body.className = ''
  body.classList.toggle(weatherType)
}

export const delay = (ms = 250) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export const updateLoader = (progressWidth) => {
  const loaderFill = document.querySelector('.loading-progress-fill')
  loaderFill.style.width = `${progressWidth}%`
}

export function showErrorPopover(errorHeading, errParaText) {
  const errorPopover = document.getElementById('error-popover')
  const errorHeadingText = document.querySelector('.error-heading')
  const errorParaText = document.querySelector('.error-message')

  errorHeadingText.textContent = `Error: ${errorHeading}`
  errorParaText.textContent = errParaText
  errorPopover.showPopover()
}
