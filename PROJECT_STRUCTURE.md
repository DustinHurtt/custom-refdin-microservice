# Miami Beach Listings - Technical Documentation

## 📁 Complete Project Structure

```
miami-beach-listings/
├── client/                               # React Frontend
│   ├── src/
│   │   ├── components/                  # React Components
│   │   │   ├── Header.jsx              # Miami Beach header with gradient
│   │   │   ├── Instructions.jsx        # Collapsible instructions
│   │   │   ├── URLInput.jsx            # Add/manage listings
│   │   │   ├── PDFGenerator.jsx        # PDF controls & options
│   │   │   ├── ProgressBar.jsx         # Generation progress
│   │   │   ├── StatusCards.jsx         # Per-listing status
│   │   │   ├── LogViewer.jsx           # Terminal-style logs
│   │   │   ├── Footer.jsx              # App footer
│   │   │   └── UserNameModal.jsx       # Name entry modal
│   │   ├── services/
│   │   │   ├── api.js                  # Axios API client
│   │   │   └── pdfService.js           # jsPDF logic
│   │   ├── styles/
│   │   │   ├── index.css               # Base styles
│   │   │   └── miami-theme.css         # Miami Beach theme
│   │   ├── App.jsx                      # Main application
│   │   └── index.js                     # React entry point
│   ├── public/
│   │   └── index.html                   # HTML shell
│   ├── package.json                     # Dependencies & scripts
│   ├── vite.config.js                   # Vite configuration
│   ├── netlify.toml                     # Netlify config
│   ├── .env.example                     # Environment template
│   ├── .gitignore
│   └── README.md
│
├── server/                               # Express Backend
│   ├── config/
│   │   └── database.js                  # MongoDB connection logic
│   ├── middleware/
│   │   ├── errorHandler.js              # Global error handling
│   │   └── logger.js                    # Request logging
│   ├── models/
│   │   └── Listing.js                   # Mongoose schema
│   ├── routes/
│   │   └── listings.js                  # API routes
│   ├── server.js                        # Express app
│   ├── package.json                     # Dependencies
│   ├── Procfile                         # Railway deployment
│   ├── .env.example                     # Environment template
│   ├── .gitignore
│   └── README.md
│
├── .github/workflows/
│   └── deploy.yml                       # CI/CD pipeline
├── package.json                         # Root scripts
├── README.md                            # Main documentation
├── QUICK_START.md                       # 15-min setup guide
├── DEPLOYMENT_GUIDE.md                  # Deployment instructions
└── PROJECT_STRUCTURE.md                 # This file
```

## 🛣️ API Routes You'll Need

### Base URL: `https://your-app.railway.app/api`

```javascript
// GET all listings
GET /api/listings
Response: [
  {
    _id: "...",
    url: "https://www.redfin.com/...",
    addedBy: "Dustin",
    addedAt: "2024-02-09T...",
    title: "4201 Indian Creek Dr #8",
    image: "https://ssl.cdn-redfin.com/..."
  }
]

// POST new listing
POST /api/listings
Body: {
  url: "https://www.redfin.com/...",
  addedBy: "John"
}
Response: { success: true, listing: {...} }

// DELETE listing
DELETE /api/listings/:id
Response: { success: true }

// GET listing metadata (fetches from Redfin)
POST /api/listings/fetch-metadata
Body: { url: "https://www.redfin.com/..." }
Response: {
  title: "...",
  image: "...",
  description: "..."
}
```

## 🗄️ MongoDB Schema

```javascript
{
  url: String (required, unique),
  addedBy: String (required),
  addedAt: Date (default: now),
  title: String,
  image: String,
  description: String,
  votes: Number (default: 0)
}
```

## 🔧 Environment Variables (.env)

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/miami-listings
PORT=3001
NODE_ENV=production
CORS_ORIGIN=https://dustin-redfin.netlify.app
```

## 🚀 Quick Setup Steps

1. **Setup MongoDB Atlas** (5 mins)
   - Go to mongodb.com/cloud/atlas
   - Create free cluster
   - Get connection string

2. **Deploy Backend** (10 mins)
   - Push `server/` folder to GitHub
   - Deploy to Railway.app or Render.com
   - Add MONGODB_URI environment variable

3. **Update Frontend** (2 mins)
   - Change API_URL in index.html to your Railway URL
   - Deploy to Netlify

4. **Test** (2 mins)
   - Open your Netlify URL
   - Add a listing
   - Refresh - should persist!

## 💡 Features Included

- ✅ No password needed
- ✅ User name input
- ✅ Real-time collaboration
- ✅ Auto-fetch og:image from Redfin
- ✅ Beautiful Miami Beach styling
- ✅ PDF generation with all listings
- ✅ Shows who added each listing

Get some rest - everything will be ready when you wake up! 🌴

