# Real Estate Property Finder

A responsive real estate property listing application built with Next.js and React. Browse properties for sale and rent, explore detailed property information, and filter listings based on your preferences.

**Live Demo:** https://nextjs-real-estate.vercel.app/

## Features

- **Property Listings:** Browse properties available for sale and rent.
- **Property Search:** Filter listings by purpose, price, property type and other criteria.
- **Sorting Options:** Sort properties by popularity, price, newest listings and verification.
- **Property Details:** View property images, descriptions, pricing, bedrooms, bathrooms, area and amenities.
- **Agent Contact:** Contact property agents through phone or WhatsApp when contact details are available.
- **Responsive Interface:** User-friendly layout built with Chakra UI.
- **API Integration:** Fetch real estate listings using the Bayut API.
- **Error Handling:** Graceful handling of API errors and unavailable property information.

## Technologies Used

- Next.js
- React.js
- JavaScript (ES6+)
- Chakra UI
- Axios
- Framer Motion
- React Icons
- Bayut API (RapidAPI)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Irfanft12/nextjs-real-estate.git
```

### 2. Navigate to the project directory

```bash
cd nextjs-real-estate
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
RAPIDAPI_KEY=your_rapidapi_key
```

Add your own RapidAPI key for the Bayut API.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## API Integration

This application uses the Bayut API through RapidAPI to retrieve property listings and property information.

API credentials are managed through environment variables and should never be committed to the repository.

## Deployment

The application is deployed on Vercel.

**Live Website:** https://nextjs-real-estate.vercel.app/

## Author

**Irfan Ahmad**

Senior Front-End Developer

- GitHub: https://github.com/Irfanft12

---

*Built with Next.js and React.*