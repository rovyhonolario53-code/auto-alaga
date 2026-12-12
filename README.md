# Auto Alaga website

A static website (HTML, CSS and a little JavaScript). No build step and no database, so it works on GitHub Pages.

## Pages
- `index.html` Home (hero, services overview, why Auto Alaga, before and after, testimonials, booking call to action)
- `services.html` Services, time and price for each service, price table by vehicle size, basic maintenance
- `about.html` Story, mission, vision, who we serve, logo
- `contact.html` Booking form, Messenger, hours, area, map placeholder, FAQ
- `privacy.html` Privacy policy for booking details and third-party embeds

## Fill in the real details (one file)
Open `js/config.js`. Replace everything in [BRACKETS]: phone, email, hours, service area, Messenger link, social links, prices, times, reviews and payment methods. The pages update automatically.

The Messenger buttons stay greyed out until you paste a real link in `messenger`.

## Photos
- The service and before-and-after photos come from your Stitch draft and load from the links in `js/config.js` (`images`). If one stops loading, the site shows a labeled gray placeholder. Download the photo from Stitch, save it in `assets/images`, and paste the new path in `config.js`.
- The hero car and the logo are the ones from your Stitch draft (`assets/images/hero-car.png`, `assets/logo.png`). The car shows a real car brand's design, so consider replacing it with your own photo.

## Replace the photos
- Hero car: replace `assets/images/hero-car.png` with your own car photo as a transparent PNG. Keep the image wide, with the car cut out.
- Before and after: use the same angle for both photos, then update `seatBefore`, `seatAfter`, `hoodBefore`, `hoodAfter` in `config.js`.
- Logo: replace `assets/logo.png` (light backgrounds) and `assets/logo-light.png` (dark footer) with your final logo files.
- Map: paste your Google Maps embed code in `contact.html` where the map placeholder is.

## Put it online with GitHub Pages
1. Create a new repository on GitHub and upload all files in this folder (keep the folder structure).
2. Go to Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Notes
- The header's Dark mode toggle saves your choice in this browser.
- The booking form does not send anything by itself (a static site has no server). It checks the details, then lets the customer copy them and message you on Messenger.
- Fonts (Oswald and Roboto) load from Google Fonts, so the site needs an internet connection to look right.
- Keep a log of the AI prompts used and what your group changed, for your documentation.
