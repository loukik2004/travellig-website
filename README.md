# Wander — Travel & Holidays (React + Vite)

An minimalist travel booking frontend built with **React 19** and **Vite**, styled using the `ui-ux-pro-max` design system (`design-system/wander/MASTER.md`).

## Demo Credentials

- **Standard User** (via **Login / Register** on `index.html`):
  - Email: `user@travel.com`
  - Password: `user123`
- **Admin Portal** (restricted entry at `/admin.html` or **Admin** link in the navbar):
  - Email: `admin@wander.com`
  - Password: `admin123`

## Features

- **Home (`HomeView.jsx`)**: Frosted-glass navbar, CSS 3D orbital hero, tabbed search bar (Holiday Packages, Hotels, Flights), one-click category filter pills, pointer-tracked 3D destination cards, Bento Grid photo gallery with `<dialog>` lightbox, traveler reviews & ratings, and contact form.
- **Free AI Trip Recommender (`AiRecommender.jsx`)**: Matches natural-language trip prompts and mood presets against package budgets/keywords locally, with a keyless `text.pollinations.ai` blurb (and automatic local fallback).
- **Tour Package Details (`PackageView.jsx`)**: Highlights, inclusions checklist, numbered day-by-day travel itinerary, package reviews, and one-click booking.
- **Hotel & Flight Booking (`BookingView.jsx`)**: Hotel booking with live estimated total, flight route/date filter and booking, and **My Bookings** table with cancellation.
- **User Auth (`AuthView.jsx`)**: Registration and login persisted in `localStorage`.
- **Restricted Admin Portal (`admin.html` / `AdminView.jsx`)**: Separate Vite entry point locked behind `sessionStorage` admin authentication; manage tour packages, confirm/delete bookings, remove users, and view contact messages.

## Project Structure

```text
├── index.html                  # Main app entry point
├── admin.html                  # Separate restricted Admin Portal entry point
├── package.json                # React 19 + Vite dependencies & scripts
├── vite.config.js              # Multi-page Vite config (index.html + admin.html)
├── design-system/
│   └── wander/MASTER.md        # ui-ux-pro-max design tokens & accessibility rules
└── src/
    ├── main.jsx                # Main app mount
    ├── adminMain.jsx           # Admin portal mount
    ├── App.jsx                 # Shared state (localStorage), navigation, header/footer
    ├── data.js                 # Seed data (packages, hotels, flights, reviews, gallery)
    ├── styles.css              # Minimalist styles, 3D animations, Bento gallery, reduced-motion
    └── components/
        ├── HomeView.jsx        # Hero, search & filter, destinations, gallery, reviews, contact
        ├── AiRecommender.jsx   # Free AI trip recommender (local scoring + Pollinations fallback)
        ├── PackageView.jsx     # Package details, itinerary, package reviews
        ├── BookingView.jsx     # Hotel & flight booking + My Bookings
        ├── AuthView.jsx        # User login & registration
        └── AdminView.jsx       # Restricted admin dashboard
```

## Running

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle to dist/
```
