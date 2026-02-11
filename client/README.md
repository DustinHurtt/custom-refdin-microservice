# Miami Beach Listings - React Frontend

## 🎨 Overview

Modern React 18 application built with Vite for fast development and optimized production builds.

## 📦 Tech Stack

- **React 18** - Latest React with hooks
- **Vite** - Lightning-fast build tool
- **Axios** - HTTP client for API calls
- **jsPDF** - Client-side PDF generation
- **CSS Modules** - Scoped Miami Beach styling

## 🏗️ Architecture

### Component Hierarchy

```
App.jsx
├── UserNameModal (conditional)
├── Header
├── Instructions
├── URLInput
│   └── PDFGenerator
├── ProgressBar (conditional)
├── StatusCards
├── LogViewer
└── Footer
```

### State Management

- **App-level state** - User name, listings, progress
- **Component-level state** - Forms, toggles, local UI
- **Service layer** - API calls, PDF generation

### Data Flow

```
User Action → Component → API Service → Backend
                      ↓
                   Updates State
                      ↓
                 Re-renders UI
```

## 📁 File Structure

### Components (`src/components/`)

All components are functional with hooks:

- **Header.jsx** - Displays title, user greeting, Miami gradient
- **Instructions.jsx** - Collapsible how-to guide
- **URLInput.jsx** - Add listings, manage current list
- **PDFGenerator.jsx** - PDF options & generation control
- **ProgressBar.jsx** - Shows generation progress with ETA
- **StatusCards.jsx** - Grid of per-listing status
- **LogViewer.jsx** - Terminal-style activity log
- **Footer.jsx** - Footer with Miami accent
- **UserNameModal.jsx** - Name entry on first visit

### Services (`src/services/`)

- **api.js** - Axios client, all API endpoints
- **pdfService.js** - PDF generation with jsPDF

### Styles (`src/styles/`)

- **index.css** - Base/reset styles
- **miami-theme.css** - Complete Miami Beach theme

## 🔌 API Integration

### Endpoints Used

```javascript
// Get all listings
GET /api/listings → Array<Listing>

// Add new listing
POST /api/listings
Body: { url, addedBy }
Response: { success, listing }

// Delete listing
DELETE /api/listings/:id
Response: { success }
```

### API Service Usage

```javascript
import { getListings, addListing, deleteListing } from './services/api';

// Fetch listings
const listings = await getListings();

// Add listing
const result = await addListing(url, userName);

// Delete listing
await deleteListing(id);
```

## 🎨 Styling

### Miami Beach Theme

Colors:
- Primary: `#00c6ff` (Ocean blue)
- Secondary: `#0072ff` (Deep blue)
- Accent: `#ff00ea` (Miami pink)
- Gradients: `linear-gradient(135deg, #00c6ff, #0072ff, #ff00ea)`

### Responsive Breakpoints

- Mobile: `< 480px`
- Tablet: `480px - 768px`
- Desktop: `> 768px`

## 🚀 Development

### Start Dev Server

```bash
npm run dev
# Opens http://localhost:3000
```

### Build for Production

```bash
npm run build
# Output: dist/
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## 📦 Dependencies

### Production
- `react` & `react-dom` - Core React
- `axios` - API requests
- `jspdf` - PDF generation

### Development
- `vite` - Build tool
- `@vitejs/plugin-react` - React support
- `eslint` - Code quality

## 🔧 Configuration

### Environment Variables

Create `.env`:

```env
VITE_API_URL=http://localhost:3001        # Development
# VITE_API_URL=https://your-api.railway.app  # Production
```

### Vite Config

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
});
```

## 🌐 Deployment (Netlify)

### Build Settings

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 18+

### Environment Variables

In Netlify dashboard:
- `VITE_API_URL` = Your Railway backend URL

### Redirects

```toml
# netlify.toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🐛 Debugging

### Common Issues

**API calls failing?**
- Check `VITE_API_URL` is correct
- Verify backend is running
- Check browser console for CORS errors

**PDF not generating?**
- Check browser console for errors
- Verify jsPDF loaded (check Network tab)
- Try "Force Image Proxy" option

**Styles not loading?**
- Check CSS imports in components
- Verify Vite build completed
- Clear browser cache

## 🎯 Best Practices

- **Component composition** - Keep components small & focused
- **Prop drilling** - Minimize by using callbacks
- **Error boundaries** - Add for production
- **Code splitting** - Vite handles automatically
- **Lazy loading** - Use for heavy components if needed

## 📝 Adding New Features

### Add a New Component

1. Create file in `src/components/NewComponent.jsx`
2. Import in `App.jsx` or parent component
3. Add styles to `miami-theme.css` if needed
4. Update this README

### Add New API Endpoint

1. Add function to `src/services/api.js`
2. Use in component with async/await
3. Handle errors gracefully
4. Update loading states

## 🔐 Security

- **XSS Prevention** - React escapes by default
- **API Keys** - Never in client code
- **Environment Variables** - Use `VITE_` prefix
- **HTTPS** - Always in production (Netlify enforces)

---

Built with ❤️ and Miami Beach vibes 🏖️
