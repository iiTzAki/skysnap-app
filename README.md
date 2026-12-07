# SkySnap

A weather dashboard app that displays current conditions, a 7-day forecast,
and precipitation data for any location.

## How to Run

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Build for production: `npm run build`
- Deploy to GitHub Pages: `npm run deploy`

## Project Structure

- The project contains 4 modules, 2 CSS files, and 1 HTML template file.

**JS**

- **index.js** - App bootstrap. Contains event listeners and Weather API fetch to build dashboard on submit of the location input.

- **weatherApi.js** - Fetch/Transform. Fetches and collects the response data and transforms the response object back to call DOMbuilder to build Weather dashboard.

- **uiEffects.js** - UI side effects: loading indicator, body color toggle, delay, and error popover.

- **DOMbuilder.js** - Builds Weather dashboard sections by receiving the response data properties.

**CSS**

- **styles.css** - Contains CSS for the whole UI.
- **fonts.css** - Contains CSS font faces.

**HTML**

- **template.html** - Contains HTML markup.

## Features

- Displays current weather conditions, 7-day forecast & other metrics
- Displays sunrise & sunset schedule
- Includes Form Validation
- Dynamic Body Colors according to the weather
- Error Popover for invalid inputs and other API errors
- Supports Fahrenheit & Celsius units
- Modern animated and static icons by Meteocons
- Loading indicator for fetching and building dashboard

## Technologies Used

**Languages**
<p align="left">
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/65dea6c4eaca7da319e552c09f4cf5a9a8dab2c8/icons/HTML.svg" width="40" height="40" alt="HTML5" /> &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/65dea6c4eaca7da319e552c09f4cf5a9a8dab2c8/icons/CSS.svg" width="40" height="40" alt="CSS3" /> &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/65dea6c4eaca7da319e552c09f4cf5a9a8dab2c8/icons/JavaScript.svg" width="40" height="40" alt="JavaScript" />
</p>

**Bundler / Tooling**
<p align="left">
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/refs/heads/main/icons/Webpack-Light.svg" width="40" height="40" alt="webpack" /> &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/tandpfun/skill-icons/refs/heads/main/icons/Git.svg" width="40" height="40" alt="git" /> &nbsp;&nbsp;   
  <img src="https://cdn.simpleicons.org/eslint" width="40" height="40" alt="eslint"> &nbsp;&nbsp;
  <img src="https://cdn.simpleicons.org/prettier" width="40" height="40" alt="prettier">
</p>

## Resources & Credits

- **Fonts**
  - **Poppins**: [Google Fonts](https://fonts.google.com/specimen/Poppins)
  - **Inter**: [Google Fonts](https://fonts.google.com/specimen/Inter)
- **Icons**
  - **Material Symbols**: [Google Fonts Icons](https://fonts.google.com/icons)
  - **Meteocons**: [Meteocons Icons](https://meteocons.com/)
- **Weather Data**: [Visual Crossing](https://www.visualcrossing.com/)

## Future Improvements

- [ ] Improve responsiveness across mobile viewports.

## 📷 Preview

![Project Preview](https://github.com/user-attachments/assets/702ab666-dda9-439c-8e32-c30bf04fc7cd)
