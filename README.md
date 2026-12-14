# Real Estate Property Finder

A responsive real estate property listing application built with **Next.js, React, and Chakra UI**. The application allows users to explore properties for rent and sale, search by location, apply filters, sort listings, and view detailed property information through an interactive interface.

**Live Demo:** https://nextjs-real-estate.vercel.app/

**GitHub Repository:** https://github.com/Irfanft12/nextjs-real-estate

---

## Screenshots

### Homepage
![Real Estate Property Finder - Homepage](screenshots/homepage.png)

### Property Details
![Real Estate Property Finder - Property Details](screenshots/property-details.png)

### Property Image Lightbox
![Real Estate Property Finder - Lightbox](screenshots/lightbox.png)

### Property Location Autocomplete
![Real Estate Property Finder - Autocomplete](screenshots/location-autocomplete.png)

---

## Features

### Property Discovery
- Browse property listings available for rent and sale.
- Explore featured rental and buying property sections.
- View property prices, images, descriptions, bedrooms, bathrooms, and area information.

### Search and Filtering
- Search properties using location autocomplete.
- Search locations by city, community, or area.
- Filter properties by purpose, price range, property type, bedrooms, bathrooms, area, and furnishing status.
- Apply rental frequency filters when searching for rental properties.
- Sort listings by popularity, price, latest listings, and verification.

### Property Listings and Pagination
- Display property listings in responsive cards.
- Load More functionality to progressively display additional properties.
- Fetch subsequent pages from the API when users request more listings.
- Preserve the selected search criteria when loading additional results.

### Property Details
- View detailed property information.
- Explore property descriptions, amenities, pricing, and property specifications.
- Display agency information and logos.
- Contact property agents through phone or WhatsApp when contact details are available.

### Interactive Image Gallery
- Browse property images using clickable thumbnails.
- Open images in a fullscreen lightbox.
- Navigate between images using previous and next controls.
- Use keyboard arrow keys for image navigation.
- Close the lightbox using the Escape key.
- Lock background scrolling while the lightbox is open.

### Responsive Design
- Responsive navigation and search interface.
- Mobile-friendly property cards and layouts.
- Responsive filters and property image gallery.
- Built using Chakra UI components.

### Performance and Error Handling
- Server-side rendering for search results and property details.
- Static generation with Incremental Static Regeneration (ISR) for homepage listings.
- API requests handled through reusable Axios utility functions.
- Environment variables used to protect API credentials.
- Graceful handling of API errors and unavailable property information.

---

## Technologies Used

- **Next.js** – React framework and server-side rendering.
- **React.js** – Component-based user interface.
- **JavaScript (ES6+)** – Application logic.
- **Chakra UI** – Responsive UI components and styling.
- **Axios** – API requests.
- **Framer Motion** – Animations and transitions.
- **React Icons** – Interface icons.
- **Bayut API (RapidAPI)** – Real estate property data.
- **Vercel** – Application deployment.

---

## Getting Started

### Prerequisites

- Node.js
- npm
- A RapidAPI account with access to the Bayut API.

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

### 6. Create a production build

```bash
npm run build
```

---

## API Integration

The application uses the **Bayut API through RapidAPI** to retrieve property listings, location suggestions, and property details.

API requests are handled through reusable Axios functions and Next.js API routes where appropriate.

API credentials are stored in environment variables to avoid exposing sensitive information in the source code.

---

## Deployment

The application is deployed on **Vercel**.

**Live Website:** https://nextjs-real-estate.vercel.app/

---

## Author

**Irfan Ahmad**  
Senior Front-End Developer

- **GitHub:** https://github.com/Irfanft12

---

*Built with Next.js, React, and Chakra UI.*