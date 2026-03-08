# Raksha360 — React Frontend

Healthcare platform frontend built with React + React Router.

## Setup

```bash
npm install
npm start        # dev server at localhost:3000
npm run build    # production build in /build
```

## Deploy to Cloudflare Pages

1. Push this folder to GitHub as `raksha360-frontend`
2. Go to Cloudflare → Workers & Pages → Create → Pages → Connect to Git
3. Select the repo
4. Build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `build`
5. Click Save and Deploy

## Features
- 🏠 Home page with hero, stats, specialties
- 🔍 Doctor search & booking
- 📅 Appointment management
- 📂 Health records vault
- 🔐 JWT authentication (register/login)
- 📱 Fully responsive

## API
Connected to: `https://raksha360-backend-production.up.railway.app/api`
