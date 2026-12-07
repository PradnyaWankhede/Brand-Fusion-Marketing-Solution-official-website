# Brand Fusion Marketing Solution (BFMS) — Corporate Website

Official corporate website and B2B FMCG product catalogue for **Brand Fusion Marketing Solution (BFMS)**, Sangamner, District Ahilyanagar, Maharashtra, India.

**Tagline:** *Partner Up to Produce Meaning and Value*

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons
- **Backend (Optional Enquiry Mailer):** Node.js, Express.js, Helmet, Rate Limiter, Nodemailer (`server/`)

## Project Structure
- `public/images/bfms-logo.jpg` — Official BFMS corporate logo
- `src/data/company.ts` — Verified office address, contact info, working hours, editable team/testimonial/social/statutory placeholders
- `src/data/products.ts` — Centralized data-driven catalogue containing all 71 product entries (Eatera Foods, Sanzy, Adnya Agarbatti, Adnya Dhoop, Biscuits, Drinks)
- `src/data/services.ts` — Distribution services, featured categories, business highlights, and value propositions
- `src/components/map/MaharashtraMap.tsx` — Interactive Maharashtra state outline map highlighting Sangamner (District Ahilyanagar) and planned future expansion corridors
- `src/pages/` — Home, About Us, Our Products, Product Detail, Distribution Services, Why Choose Us, Our Network, Contact Us, Get a Quote, and 7 Legal/Compliance pages
- `server/index.js` — Express API server for `/api/contact` and `/api/quote`

## Development & Build
```bash
# Install frontend dependencies
npm install

# Run development server
npm run dev

# Type-check & create production build
npm run build
```

### Optional Backend Enquiry Server
```bash
cd server
npm install
# Copy ../.env.example to .env and configure SMTP credentials
npm start
```

## Legal Review Note
Statutory registration placeholders (`GSTIN`, `CIN/Registration`, `FSSAI`) and legal policy pages in `src/pages/LegalPage.tsx` should be reviewed and finalized by a qualified Indian legal professional prior to live commercial publication.
