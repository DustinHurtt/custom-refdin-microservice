# 🚀 Deployment Guide - Miami Beach Listings

## Step 1: Setup MongoDB Atlas (5 minutes)

1. Go to **https://www.mongodb.com/cloud/atlas**
2. Click **"Start Free"** or **"Sign In"**
3. Create a **Free Cluster** (M0 tier)
4. Click **"Connect"** → **"Connect your application"**
5. Copy the connection string:
   ```
   mongodb+srv://username:<password>@cluster.mongodb.net/miami-listings
   ```
6. Replace `<password>` with your actual password
7. Replace `miami-listings` with your database name

## Step 2: Deploy Backend to Railway (10 minutes)

### Option A: Railway (Recommended)
1. Go to **https://railway.app**
2. Sign in with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select your `server/` folder
5. Add Environment Variables:
   - `MONGODB_URI` = your connection string from Step 1
   - `PORT` = `3001`
   - `NODE_ENV` = `production`
   - `CORS_ORIGIN` = `https://dustin-redfin.netlify.app`
6. Railway will give you a URL like: `https://miami-listings.up.railway.app`
7. **Save this URL** - you'll need it for the frontend!

### Option B: Render
1. Go to **https://render.com**
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo
4. Set **Root Directory** to `server`
5. Add Environment Variables (same as above)
6. Deploy!

## Step 3: Update Frontend (2 minutes)

In your `index.html`, find this line and update the API URL:

```javascript
const API_URL = 'YOUR_RAILWAY_URL_HERE/api';
```

Change it to:
```javascript
const API_URL = 'https://miami-listings.up.railway.app/api';
```

## Step 4: Deploy Frontend to Netlify (3 minutes)

1. Go to **https://app.netlify.com**
2. Click **"Add new site"** → **"Deploy manually"**
3. Drag & drop your **updated** `index.html` file
4. Once deployed, click **"Site settings"** → **"Change site name"**
5. Set name to: **`dustin-redfin`**
6. Your final URL: **`https://dustin-redfin.netlify.app`**

## Step 5: Test Everything! 🎉

1. Open `https://dustin-redfin.netlify.app`
2. Enter your name
3. Add a Redfin listing URL
4. Open in another browser/device
5. You should see the same listing!

## 🔧 Troubleshooting

### Backend not responding?
- Check Railway logs for errors
- Verify MongoDB connection string is correct
- Make sure all environment variables are set

### Frontend can't reach backend?
- Check CORS_ORIGIN matches your Netlify URL exactly
- Verify API_URL in index.html is correct
- Check browser console for errors

### Listings not saving?
- Check MongoDB Atlas → Collections
- Verify listing model is correct
- Check server logs

## 📊 Monitoring

- **Railway Dashboard**: View logs, metrics, deployments
- **MongoDB Atlas**: View data, collections, queries
- **Netlify Dashboard**: View deployments, build logs

## 💰 Cost

- **MongoDB Atlas**: FREE (M0 tier, 512MB storage)
- **Railway**: FREE ($5 credit/month, plenty for this app)
- **Netlify**: FREE (static hosting)

**Total cost: $0/month** 🎉

---

Need help? Everything is ready in the files I created. Get some rest, and we'll get this deployed when you're ready! 🌴💙

