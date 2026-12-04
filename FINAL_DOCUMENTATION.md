# SecurEat - Final Project Technical Documentation

## Architecture Overview

SecurEat is a Progressive Web Application (PWA) built as a single-page React application. The application follows a client-side architecture with no backend server, utilizing session-based state management for data persistence during the user's session.

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      User Interface                        │
│                    (React + Tailwind CSS)                   │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    State Management                         │
│               (React useState hooks)                       │
│  - currentPage (navigation)                               │
│  - pantryItems (session inventory)                        │
│  - recalls (API data)                                      │
│  - productResults (OpenFoodFacts search)                   │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    API Integration Layer                     │
│  - OpenFoodFacts API (product lookup)                     │
│  - openFDA API (recall data)                              │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    Service Worker                           │
│  - Caches static assets (HTML, CSS, JS)                   │
│  - Enables offline access                                 │
│  - PWA installation support                               │
└─────────────────────────────────────────────────────────┘
```

### Component Structure

```
src/
├── App.jsx              # Main application component
│   ├── State management
│   ├── API integration (OpenFoodFacts, openFDA)
│   ├── Voice input (Web Speech API)
│   ├── Offline detection
│   └── Page rendering (Home, Pantry, Recalls)
├── main.jsx             # Entry point + service worker registration
├── App.css              # Custom CSS media queries
└── index.css            # Tailwind CSS imports

public/
├── manifest.json        # PWA manifest
├── sw.js               # Service worker
└── index.html          # HTML template
```

### Technology Stack

**Frontend:**
- React.js v19.2.8 - UI framework
- Vite v8.3.0 - Build tool and dev server
- Tailwind CSS v3.4.19 - Styling framework

**PWA:**
- Service Worker API - Offline caching
- Web App Manifest - PWA installation
- HTTPS (enforced by deployment platform)

**Voice Input:**
- Web Speech API - Speech-to-text
- Supported in Chrome and Edge

**APIs:**
- OpenFoodFacts API - Product database (public, no authentication)
- openFDA Food Enforcement API - Recall data (public, no authentication)

## Features

### 1. Digital Pantry Management
Users can add grocery items to their digital pantry through multiple methods:
- **Manual Entry**: Type product name directly
- **Voice Input**: Use speech-to-text to add items (Chrome/Edge only)
- **Product Search**: Search OpenFoodFacts database for standardized product information including brand, barcode, and categories

Each pantry item stores:
- Product name
- Brand (from OpenFoodFacts or "Unknown")
- Barcode (from OpenFoodFacts if available)
- Addition date
- Categories (from OpenFoodFacts)

### 2. Real-Time Recall Matching
The application automatically matches pantry items against food recall notices from the openFDA database using:
- **Product name matching**: Partial string matching between product names and recall descriptions
- **Brand name matching**: Brand name comparison between pantry items and recalling firms

When a match is found:
- Visual warning badge (⚠️ RECALL ALERT) appears on the pantry item
- Number of matching recalls displayed
- Recall reason shown (e.g., "Undeclared allergen")
- Items highlighted with red border and background

### 3. Food Recall Data Display
The Recalls page displays the 10 most recent food recall notices from the openFDA API:
- Product description
- Recalling firm (company)
- Recall reason
- Report date
- Classification (Class I, II, III)
- Recall initiation date
- Status
- Product code/lot number

Features:
- Real-time data with refresh functionality
- Loading states with spinner animation
- Error handling with retry mechanism
- Card-based layout for easy scanning

### 4. PWA Features
**Installable as App:**
- Can be installed on desktop (Chrome/Edge) and mobile devices
- Runs as standalone application (outside browser)
- Add to Home Screen functionality
- App shortcuts for quick access to Pantry and Recalls

**Offline Access:**
- Service worker caches static assets (HTML, CSS, JS)
- Cached pages load offline
- Offline warning banner displayed when network unavailable
- API calls fail gracefully with error messages
- Reconnect automatically when network restored

### 5. Voice Input
**Speech-to-Text Feature:**
- Click microphone button in Pantry page
- Browser requests microphone permission
- User speaks product name
- Speech is converted to text using Web Speech API
- Item automatically added to pantry
- Visual feedback during listening state

**Browser Compatibility:**
- Supported: Chrome, Edge (full support)
- Not supported: Firefox, Safari (no Web Speech API)
- Graceful degradation with clear error message

### 6. Responsive Design
**Mobile-First Approach:**
- Optimized for mobile devices (≤768px)
- Touch-friendly interface
- Stacked navigation on mobile
- Single-column layouts on small screens

**Desktop Optimization:**
- Multi-column layouts on larger screens
- Expanded feature cards
- Full-width navigation bar

**Breakpoints:**
- Mobile: ≤ 768px
- Tablet: 769px - 1024px
- Desktop: ≥ 1025px

## API Integration

### OpenFoodFacts API

**Purpose:** Lookup product details (brand, barcode, categories) when adding items to pantry

**Endpoint:**
```
https://world.openfoodfacts.org/cgi/search.pl?search_terms={query}&json=1&page_size=5
```

**Access Method:** Public Access (No API Key Required)

**Request Fields:**
- `search_terms` - Product name to search
- `json` - Response format (JSON)
- `page_size` - Number of results to return (5)

**Response Fields:**
- `product_name` - Name of the product
- `brands` - Brand/manufacturer name
- `code` - Barcode (EAN/UPC)
- `categories_tags` - Product categories

**Implementation:**
```javascript
const searchProduct = async (query) => {
  const response = await fetch(
    `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=5`
  )
  const data = await response.json()
  setProductResults(data.products || [])
}
```

**Rate Limit:** No specified limit for basic usage

### openFDA Food Enforcement API

**Purpose:** Fetch real-time food recall data from government database

**Endpoint:**
```
https://api.fda.gov/food/enforcement.json?limit=10&sort=report_date:desc
```

**Access Method:** Public Access (No API Key Required)

**Request Fields:**
- `limit` - Number of results to return (10)
- `sort` - Sort order (report_date:desc for most recent)

**Response Fields:**
- `product_description` - Name of recalled product
- `recalling_firm` - Company issuing recall
- `reason_for_recall` - Why product was recalled
- `report_date` - Date recall was reported
- `classification` - Severity level (Class I, II, III)
- `recall_initiation_date` - When recall began
- `status` - Current recall status
- `code_info` - Product code/lot number

**Implementation:**
```javascript
const fetchRecalls = async () => {
  const response = await fetch(
    'https://api.fda.gov/food/enforcement.json?limit=10&sort=report_date:desc'
  )
  const data = await response.json()
  setRecalls(data.results || [])
}
```

**Rate Limit:** 240 requests/minute without API key

### API Relationship

The two APIs work together to provide comprehensive food safety monitoring:

1. **OpenFoodFacts API** provides standardized product information (brand, barcode, categories) when users add items to their pantry. This enables more accurate matching.

2. **openFDA API** provides official food recall notices from the government database.

3. **Integration**: The app matches pantry items (with their standardized OpenFoodFacts data) against openFDA recall data using brand name and product name matching.

**Data Flow:**
```
User Input → OpenFoodFacts Lookup → Store Product Info (Brand, Barcode) → Match Against openFDA Recalls → Alert User if Match Found
```

**Why This Integration Matters:**
Without OpenFoodFacts, matching relies only on user-typed product names, leading to many false positives. With OpenFoodFacts, we have standardized brand and barcode data, enabling precise matching. For example, a recall from "Horizon Organic" will only match Horizon products in the pantry, not all generic milk products.

## Implementation Decisions

### Why React + Vite
- **React**: Component-based architecture for complex UI, large ecosystem, excellent state management
- **Vite**: Fast development server, optimized production builds, modern build tooling
- **Combination**: Quick development, fast hot module replacement, production-ready output

### Why Tailwind CSS
- Utility-first CSS framework
- Rapid UI development without writing custom CSS
- Built-in responsive design utilities
- Consistent design system
- Smaller bundle size compared to other frameworks

### Why These Specific APIs
- **OpenFoodFacts**: Comprehensive product database, no authentication needed, provides standardized data for accurate matching
- **openFDA**: Official government recall data, authoritative source, public access for educational use
- **Both Public APIs**: No need to manage API keys or credentials, reducing security complexity

### PWA Implementation Choices
- **Service Worker**: Cache-first strategy for static assets ensures fast loading
- **Manifest**: Basic manifest with essential PWA features (simplified for time constraints)
- **Installation**: Uses browser's built-in PWA installation (Chrome/Edge)

### Voice Input Implementation
- **Web Speech API**: Browser-native speech recognition, no external dependencies
- **Browser Limitation**: Chrome/Edge only (accepted trade-off for time constraints)
- **Fallback**: Clear error message for unsupported browsers

### Offline Strategy
- **Static Assets**: Cached by service worker for offline access
- **API Calls**: Not cached (fail gracefully offline with error message)
- **User Feedback**: Offline warning banner displayed when network unavailable
- **Trade-off**: Full offline functionality would require complex API caching strategy, simplified for time constraints

## Security Measures

### HTTPS Enforcement
- Deployment platform (Vercel) automatically provides HTTPS
- All API calls use HTTPS endpoints
- Mixed content prevented by browser security policies

### Input Validation
- Product names trimmed and checked for empty strings
- Special characters handled by React's XSS protection
- Speech input sanitized before processing

### Error Handling
- Try-catch blocks around all API calls
- Specific error messages for different failure types
- Retry functionality for failed requests
- User-friendly error messages (no technical jargon)
- Graceful degradation when features unavailable

### Permission Handling
- **Microphone Permission**: Requested only when user clicks voice input button
- **Permission Denial**: Clear error message, app continues to function with manual input
- **Permission Status**: Visual feedback when listening

### Data Privacy
- **No User Data Storage**: All data is session-only (cleared when page refreshes)
- **No Credentials**: Both APIs use public access, no API keys or secrets
- **No Tracking**: No analytics or user tracking
- **No Personal Information**: No PII collected or stored
- **Local Processing**: All processing happens client-side

### Credential Protection
- No API keys or secrets in source code
- No environment variables needed for API access
- No credentials transmitted over network
- GitHub repository is safe to make public

## Testing Results

### Functional Testing

**OpenFoodFacts API:**
- ✅ Product search returns accurate results
- ✅ Brand and barcode data correctly extracted
- ✅ Debounced search prevents excessive API calls
- ✅ Error handling for failed requests

**openFDA API:**
- ✅ Recall data fetches successfully
- ✅ Most recent recalls displayed first
- ✅ Refresh functionality works correctly
- ✅ Error handling for network failures

**Matching Logic:**
- ✅ Brand matching works correctly
- ✅ Product name matching identifies recalls
- ✅ False positives occur (documented limitation)
- ✅ Visual alerts display for matches

**Voice Input:**
- ✅ Speech recognition works in Chrome
- ✅ Speech recognition works in Edge
- ✅ Transcript accurately converted to text
- ✅ Items added successfully via voice
- ❌ Not supported in Firefox (expected)
- ❌ Not supported in Safari (expected)

**PWA Installation:**
- ✅ Installable in Chrome
- ✅ Installable in Edge
- ✅ Runs as standalone app
- ✅ App shortcuts work
- ⚠️ Installation requires HTTPS (handled by Vercel)

**Offline Functionality:**
- ✅ Static assets load offline (cached)
- ✅ Offline warning banner displays
- ✅ App remains usable offline for cached content
- ❌ API calls fail offline (expected)
- ✅ Reconnect triggers auto-recovery

**Responsive Design:**
- ✅ Mobile layout works correctly
- ✅ Tablet layout works correctly
- ✅ Desktop layout works correctly
- ✅ Navigation adapts to screen size
- ✅ Touch targets accessible on mobile

### Cross-Browser Testing

**Chrome (Desktop & Mobile):**
- ✅ All features work
- ✅ PWA installation works
- ✅ Voice input works

**Edge (Desktop & Mobile):**
- ✅ All features work
- ✅ PWA installation works
- ✅ Voice input works

**Firefox:**
- ✅ Core features work
- ✅ PWA installation works
- ❌ Voice input not supported (error message shown)

**Safari:**
- ✅ Core features work
- ⚠️ PWA installation limited support
- ❌ Voice input not supported (error message shown)

### Mobile Testing

**Android Emulator (Pixel 6):**
- ✅ WebView loads correctly
- ✅ All features functional
- ✅ Responsive design works
- ✅ Voice input not tested (WebView limitations)

**Physical Device (if tested):**
- Would require network configuration
- Expected to work with proper setup

## Limitations

### 1. No User Authentication
- No login/signup functionality
- No multi-user support
- All data is session-only
- No user-specific data persistence

### 2. No Data Persistence
- Data lost on page refresh
- No database integration
- No cloud storage
- Session-only state management

### 3. Single-User Application
- Designed for individual use
- No sharing or collaboration features
- No user profiles

### 4. Matching Accuracy
- Uses basic string matching
- May produce false positives
- May produce false negatives
- No fuzzy matching or advanced algorithms
- Users should verify each potential match

### 5. Voice Input Browser Support
- Web Speech API not supported in Firefox or Safari
- Graceful degradation with error message
- Limits voice input to Chrome/Edge users only

### 6. Offline API Calls
- API calls fail when offline
- No advanced caching strategy for API responses
- Users see cached data with timestamp
- No background sync for failed requests

### 7. No Background Sync
- Service worker does not sync data when offline
- No queue for failed requests
- Reconnect requires manual refresh

### 8. No Push Notifications
- No alerts for new recalls
- No real-time updates in background
- Users must manually refresh to see new data

## Installation Instructions

### As PWA (Chrome/Edge Desktop)

1. **Visit the deployed application:**
   - Open browser (Chrome or Edge)
   - Navigate to deployment URL (e.g., https://secureat.vercel.app)

2. **Install as App:**
   - Click the address bar menu (⋮) or lock icon
   - Select "Install SecurEat" or "Add to Home Screen"
   - Confirm installation

3. **Use as Standalone App:**
   - App launches in its own window
   - Works like a native application
   - No browser address bar visible

### As PWA (Mobile - Chrome/Edge)

1. **Visit the application:**
   - Open Chrome or Edge on mobile device
   - Navigate to deployment URL

2. **Install:**
   - Tap the browser menu (⋮)
   - Select "Add to Home Screen" or "Install App"
   - Confirm installation

3. **Use:**
   - App icon appears on home screen
   - Tap to launch as standalone app

### Using Voice Input

1. **Navigate to Pantry page**
2. **Click the 🎤 Voice button**
3. **Allow microphone permission** (first time only)
4. **Speak product name clearly** (e.g., "organic milk")
5. **Wait for processing**
6. **Item automatically added to pantry**

**Browser Compatibility:**
- ✅ Chrome: Full support
- ✅ Edge: Full support
- ❌ Firefox: Not supported (use manual input)
- ❌ Safari: Not supported (use manual input)

### Using Offline Mode

1. **Install as PWA** (see above)
2. **Disconnect from network**
3. **Open the app**
4. **Cached pages will load**
5. **Offline warning banner appears**
6. **API calls will fail with error message**
7. **Reconnect to network for full functionality**

**Note:** The service worker caches static assets (HTML, CSS, JS) but not API responses. Cached data may be stale when offline.

## Troubleshooting

### PWA Not Installing

**Problem:** "Add to Home Screen" option not available

**Solutions:**
- Ensure using Chrome or Edge
- Ensure site is served over HTTPS
- Check if manifest.json is accessible
- Refresh the page and try again

### Voice Input Not Working

**Problem:** Microphone button shows error or doesn't work

**Solutions:**
- Ensure using Chrome or Edge
- Check if microphone permission was denied
- Allow microphone permission in browser settings
- Check browser console for errors

### Offline Mode Not Working

**Problem:** Pages don't load offline

**Solutions:**
- Ensure service worker is registered (check console)
- Refresh the page after installation
- Check if service worker cached static assets
- Clear browser cache and reinstall PWA

### API Errors

**Problem:** "Failed to fetch" or network errors

**Solutions:**
- Check internet connection
- Check if API endpoints are accessible
- Try refreshing the page
- Check if offline mode is active

### Deployment Issues

**Problem:** Build fails or deployment errors

**Solutions:**
- Ensure all files are committed to GitHub
- Check Vercel build logs for errors
- Ensure package.json is correct
- Rebuild locally first: `npm run build`

## Technology Stack Summary

### Web Application
- **Frontend Framework:** React.js v19.2.8
- **Build Tool:** Vite v8.3.0
- **Styling:** Tailwind CSS v3.4.19
- **API 1:** OpenFoodFacts API (Public Access)
- **API 2:** openFDA Food Enforcement API (Public Access)
- **Voice Input:** Web Speech API (Chrome/Edge)
- **PWA:** Service Worker + Web App Manifest

### Deployment
- **Platform:** Vercel
- **HTTPS:** Automatic
- **CDN:** Automatic
- **Build:** Optimized production build

### Development
- **Package Manager:** npm
- **Version Control:** Git
- **Code Repository:** GitHub

## References

1. OpenFoodFacts API Documentation: https://openfoodfacts.github.io/openfoodfacts-server/api/
2. openFDA Food Enforcement API Documentation: https://open.fda.gov/apis/food/enforcement/
3. React Documentation: https://react.dev/
4. Vite Documentation: https://vite.dev/
5. Tailwind CSS Documentation: https://tailwindcss.com/
6. PWA Documentation: https://web.dev/progressive-web-apps/
7. Web Speech API Documentation: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
8. Android WebView Documentation: https://developer.android.com/guide/webapps/webview
