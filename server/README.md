# Miami Beach Listings - Backend Server

## Quick Start

```bash
cd server
npm install
```

Create `.env` file:
```
MONGODB_URI=your_mongodb_connection_string
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

Run locally:
```bash
npm run dev
```

## API Endpoints

- `GET /api/listings` - Get all listings
- `POST /api/listings` - Add new listing
- `DELETE /api/listings/:id` - Remove listing
- `POST /api/listings/:id/vote` - Vote on listing
- `GET /health` - Health check

See `PROJECT_STRUCTURE.md` in root for full API documentation.

