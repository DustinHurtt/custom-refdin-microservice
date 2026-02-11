# 🏖️ Miami Beach Listings - Full Stack MERN Application

A beautiful, collaborative real-time tool for finding and sharing Miami Beach property listings. Built with modern React, Express, MongoDB, and deployed as a professional microservice.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)

---

## ✨ Features

### 🤝 Real-Time Collaboration
- Everyone can add/remove listings simultaneously
- Changes sync instantly across all devices
- MongoDB-backed persistence - never lose data

### 🎨 Beautiful Miami Beach Design
- Vibrant gradient colors (ocean blues, pinks, turquoise)
- Smooth animations and transitions
- Fully responsive (desktop, tablet, mobile)
- Hopeful, positive aesthetic

### 📸 Automatic Image Fetching
- Pulls `og:image` metadata from Redfin automatically
- Multi-proxy fallback for reliability
- No manual image uploads needed

### 📄 PDF Generation
- Creates gorgeous, styled PDFs with clickable images
- Miami Beach themed layout
- Includes all listing details
- Generated client-side (no server load)

### 👤 Simple Authentication
- Name-based (no passwords or accounts)
- Just enter your name and start collaborating
- Perfect for teams and families

---

## 🏗️ Architecture

### Full MERN Stack
- **Frontend**: React 18 + Vite (fast builds)
- **Backend**: Express.js + Node.js
- **Database**: MongoDB (Atlas)
- **Deployment**: Netlify (frontend) + Railway (backend)

### Project Structure

```
miami-beach-listings/
├── client/                        # React Frontend
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── Header.jsx
│   │   │   ├── Instructions.jsx
│   │   │   ├── URLInput.jsx
│   │   │   ├── PDFGenerator.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── StatusCards.jsx
│   │   │   ├── LogViewer.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── UserNameModal.jsx
│   │   ├── services/
│   │   │   ├── api.js            # API client
│   │   │   └── pdfService.js     # PDF generation
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   └── miami-theme.css   # Miami Beach styling
│   │   ├── App.jsx               # Main app
│   │   └── index.js              # Entry point
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── netlify.toml              # Netlify config
│
├── server/                        # Express Backend
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── middleware/
│   │   ├── errorHandler.js       # Global error handling
│   │   └── logger.js             # Request logging
│   ├── models/
│   │   └── Listing.js            # Mongoose schema
│   ├── routes/
│   │   └── listings.js           # API routes
│   ├── server.js                 # Main server file
│   ├── package.json
│   ├── Procfile                  # Railway deployment
│   └── .env.example
│
├── .github/workflows/
│   └── deploy.yml                # CI/CD pipeline
├── package.json                  # Root package (scripts)
├── README.md                     # This file
├── QUICK_START.md                # 15-min setup guide
├── DEPLOYMENT_GUIDE.md           # Detailed deployment
└── PROJECT_STRUCTURE.md          # Technical documentation
```

---

## 🚀 Quick Start

### Option 1: Read the Quick Start Guide
👉 See [QUICK_START.md](./QUICK_START.md) for a 15-minute setup

### Option 2: Manual Setup

#### 1. Install Dependencies
```bash
npm run install-all
```

#### 2. Configure Environment
```bash
# Server
cd server
cp .env.example .env
# Edit .env with your MongoDB URI

# Client
cd client
cp .env.example .env
# Edit .env with your API URL
```

#### 3. Start Development
```bash
# From root - runs both servers
npm run dev

# Backend: http://localhost:3001
# Frontend: http://localhost:3000
```

---

## 🌐 Deployment

### Production Stack
- **Frontend**: Netlify (https://dustin-redfin.netlify.app)
- **Backend**: Railway (https://miami-listings.up.railway.app)
- **Database**: MongoDB Atlas (Free M0 tier)

### Deploy in 3 Steps

1. **Deploy Backend to Railway** (5 mins)
   - See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md#step-1)

2. **Deploy Frontend to Netlify** (3 mins)
   - See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md#step-2)

3. **Update Environment Variables** (2 mins)
   - See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md#step-3)

**Total deployment time: ~10 minutes**

---

## 📡 API Endpoints

### Listings
- `GET /api/listings` - Get all listings
- `POST /api/listings` - Add new listing
  ```json
  {
    "url": "https://www.redfin.com/FL/Miami-Beach/...",
    "addedBy": "Dustin"
  }
  ```
- `DELETE /api/listings/:id` - Delete listing
- `POST /api/listings/:id/vote` - Vote on listing (optional)

### Metadata
- `POST /api/listings/fetch-metadata` - Fetch listing metadata
  ```json
  {
    "url": "https://www.redfin.com/..."
  }
  ```

### Health Check
- `GET /health` - Server status

---

## 🎨 Features in Detail

### Component Architecture
- **Modular React components** - Easy to modify and extend
- **Service layer separation** - Clean API and PDF logic
- **Custom hooks** - Reusable state management
- **Proper error handling** - User-friendly error messages

### PDF Generation
- **Client-side rendering** - No server processing needed
- **Miami Beach styling** - Matches web interface
- **Clickable images & URLs** - Interactive PDFs
- **Automatic pagination** - Handles any number of listings

### Image Handling
- **Multi-proxy fallback** - Bypasses CORS/bot detection
- **Automatic retry logic** - Ensures images load
- **Skeleton loading states** - Smooth UX
- **Error gracefully** - Continues without failed images

---

## 💰 Cost

All services use free tiers:

- **MongoDB Atlas**: FREE (M0 tier, 512MB)
- **Railway**: FREE ($5 credit/month)
- **Netlify**: FREE (100GB bandwidth)

**Total: $0/month** 🎉

---

## 🔒 Security

- **Environment variables** - Secrets never in code
- **CORS protection** - Only your domain allowed
- **Input validation** - MongoDB injection prevention
- **Error handling** - No stack traces in production
- **Rate limiting ready** - Can add if needed

---

## 🛠️ Development

### Available Scripts

**Root**
```bash
npm run dev              # Run both client & server
npm run install-all      # Install all dependencies
npm run build            # Build client for production
```

**Client** (`cd client`)
```bash
npm run dev              # Start dev server (port 3000)
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
```

**Server** (`cd server`)
```bash
npm run dev              # Start with nodemon
npm start                # Start production server
```

---

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Get running in 15 minutes
- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Detailed deployment steps
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Technical deep dive
- **[client/README.md](./client/README.md)** - Frontend documentation
- **[server/README.md](./server/README.md)** - Backend documentation

---

## 🐛 Troubleshooting

### Common Issues

**Backend won't start?**
- Check MongoDB connection string in `.env`
- Ensure MongoDB Atlas IP whitelist includes your IP
- Check server logs for specific errors

**Frontend can't reach backend?**
- Verify `VITE_API_URL` in client `.env`
- Check CORS settings in server
- Ensure backend is running

**Images not loading in PDF?**
- Enable "Force Image Proxy" option
- Check browser console for CORS errors
- Verify Redfin URLs are valid

---

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your own use!

---

## 📝 License

MIT License - feel free to use for any purpose

---

## 💙 Built With Love

Created to help find the perfect Miami Beach property during challenging times.

**Stay strong. Keep the faith. 🏖️💪**

---

## 📞 Support

Questions? Check the documentation or review the code - it's well-commented!

---

**Happy house hunting! 🏡✨**
