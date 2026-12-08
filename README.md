# Real Estate Property Finder

A responsive real estate property listing application built with **Next.js, React, and Chakra UI**. Browse properties for rent and sale, search and filter listings, explore detailed property information, and connect with property agents.

**Live Demo:** https://nextjs-real-estate.vercel.app/

## Screenshots

### Homepage

![Real Estate Property Finder - Homepage](screenshots/homepage.png)

### Property Details

![Real Estate Property Finder - Property Details](screenshots/property-details.png)

## Features

- **Property Listings:** Browse properties available for sale and rent.
- **Property Search:** Filter listings by purpose, price, property type, and other criteria.
- **Sorting Options:** Sort properties by popularity, price, newest listings, and verification.
- **Property Details:** Explore property images, descriptions, pricing, bedrooms, bathrooms, area, and amenities.
- **Agency Logos:** View real estate agency logos on property cards and details pages.
- **Agent Contact:** Contact property agents through phone or WhatsApp when contact details are available.
- **Responsive Interface:** User-friendly interface built with Chakra UI.
- **API Integration:** Retrieve real estate listings and property information using the Bayut API.
- **Error Handling:** Gracefully handle API errors and unavailable property information.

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

### Prerequisites

- Node.js
- npm
- A RapidAPI account with access to the Bayut API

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

Create a `.env.local` file in the project root and add your RapidAPI key:

```env
RAPIDAPI_KEY=your_rapidapi_key
```

**Important:** Never commit your API key or `.env.local` file to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration

This application uses the Bayut API through RapidAPI to retrieve property listings and detailed property information.

API credentials are managed through environment variables to keep sensitive information out of the source code.

## Deployment

The application is deployed on Vercel.

**Live Website:** https://nextjs-real-estate.vercel.app/

## Author

**Irfan Ahmad**  
Senior Front-End Developer

- **GitHub:** https://github.com/Irfanft12

---

*Built with Next.js and React.*
