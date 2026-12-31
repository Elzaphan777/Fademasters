# Fade Masters

A responsive barbershop website for **Fade Masters**, a grooming business in Kumasi, Ghana.

## Features

- Responsive layout for desktop and mobile devices
- Services and pricing section
- Barbershop gallery
- Mobile navigation menu
- Appointment request form
- WhatsApp booking integration
- Automatic date restriction for past bookings
- Automatic copyright year
- Keyboard-friendly navigation and reduced-motion support

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

The project has no build process or external dependencies.

## Getting Started

1. Clone or download the repository.
2. Open `index.html` directly in a browser, or serve the project with a local web server.

### Run with a local server

Using Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```text
.
|-- index.html
|-- style.css
|-- script.js
|-- hero.jpg
|-- cut1.jpg
|-- cut2.jpg
|-- cut3.jpg
|-- cut4.jpg
`-- README.md
```

## Customization

### 1. Contact and booking details

Update the location, phone number, and opening hours in `index.html`.

Update the prices and service descriptions in the **Our Services** section.

### 2. WhatsApp booking

In `script.js`, set `WHATSAPP_NUMBER` to the full country-code and phone number, using digits only:

```js
const WHATSAPP_NUMBER = "233XXXXXXXXX";
```

Ghana's country code is `233`; omit the local leading zero.

### 3. About and gallery content

- Replace the placeholder copy in the **About Us** section.
- Replace or add gallery images and update their file names and descriptions in `index.html`.
- Replace `hero.jpg` to change the main background image.

## Deployment

Because this is a static website, it can be deployed on GitHub Pages, Netlify, Vercel, or any standard static web host.

Before deploying:

1. Replace all `[placeholder]` text.
2. Confirm each service price and booking detail.
3. Configure the WhatsApp number.
4. Test the page at desktop and mobile widths.

## License

No license is currently specified. Add a license file if you intend to allow reuse or redistribution.
