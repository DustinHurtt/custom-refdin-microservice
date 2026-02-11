# 🚀 Quick Start Guide - Miami Beach Listings

Get your collaborative listing tool running in 15 minutes!

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier)
- Netlify account (free)
- Railway account (free) OR Render account

## ⚡ Development Setup (5 minutes)

### 1. Install Dependencies

```bash
# Install all dependencies at once
npm run install-all

# OR install separately:
cd client && npm install
cd ../server && npm install
```

### 2. Setup MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster (M0 tier)
3. Create a database user
4. Get your connection string
5. Whitelist your IP (or use 0.0.0.0/0 for development)

### 3. Configure Environment Variables

**Server (.env)**
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/miami-listings
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Client (.env)**
```bash
cd client
cp .env.example .env
```

Edit `client/.env`:
```env
VITE_API_URL=http://localhost:3001
VITE_NODE_ENV=development
```

### 4. Start Development Servers

```bash
# From root directory, run both servers:
npm run dev

# OR run separately:
# Terminal 1 (server):
cd server && npm run dev

# Terminal 2 (client):
cd client && npm run dev
```

✅ Open http://localhost:3000 - You're running!

---

## 🌐 Production Deployment (10 minutes)

### Step 1: Deploy Backend to Railway

1. **Sign up** at [Railway.app](https://railway.app)
2. **New Project** → **Deploy from GitHub repo**
3. **Select** your `server` folder
4. **Add Environment Variables:**
   - `MONGODB_URI` = your MongoDB connection string
   - `PORT` = 3001
   - `NODE_ENV` = production
   - `CORS_ORIGIN` = https://dustin-redfin.netlify.app
5. **Deploy** → Save the URL (e.g., `https://miami-listings.up.railway.app`)

### Step 2: Deploy Frontend to Netlify

1. **Sign up** at [Netlify](https://netlify.com)
2. **New site** → **Deploy manually**
3. **Build the client first:**
   ```bash
   cd client
   npm run build
   ```
4. **Drag & drop** the `client/dist` folder to Netlify
5. **Site settings** → **Change site name** → `dustin-redfin`
6. **Environment variables:**
   - `VITE_API_URL` = Your Railway URL from Step 1
7. **Redeploy** to apply environment variables

### Step 3: Update CORS

Go back to Railway → Environment Variables:
- Update `CORS_ORIGIN` = `https://dustin-redfin.netlify.app`

---

## ✅ Testing Your Deployment

1. Visit **https://dustin-redfin.netlify.app**
2. Enter your name
3. Add a Redfin listing URL
4. Open in another browser/device
5. You should see the same listing!

---

## 🐛 Troubleshooting

### Backend not responding?
- Check Railway logs for errors
- Verify MongoDB connection string
- Ensure all environment variables are set

### Frontend can't reach backend?
- Check CORS_ORIGIN matches your Netlify URL exactly
- Verify VITE_API_URL is correct
- Check browser console for errors

### Listings not saving?
- Check MongoDB Atlas → Database Access
- Verify network access (IP whitelist)
- Check server logs in Railway

---

## 📊 Monitoring

- **Railway Dashboard**: View logs, metrics, deployments
- **MongoDB Atlas**: View data, collections, queries
- **Netlify Dashboard**: View deployments, build logs

---

## 💰 Cost

- **MongoDB Atlas**: FREE (M0 tier, 512MB storage)
- **Railway**: FREE ($5 credit/month)
- **Netlify**: FREE (100GB bandwidth/month)

**Total: $0/month** 🎉

---

## 🆘 Need Help?

Check the full documentation:
- `README.md` - Overview & features
- `DEPLOYMENT_GUIDE.md` - Detailed deployment
- `PROJECT_STRUCTURE.md` - Technical details

You've got this! 🏖️💪

