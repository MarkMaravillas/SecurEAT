# SecurEat - Smart Food Safety Assistant

A Progressive Web Application (PWA) that automatically cross-references a user's grocery inventory with live government food safety updates, featuring dual API integration, voice input, and offline capabilities.

## Project Overview

SecurEat is a digital pantry assistant that helps families stay safe from contaminated food products by monitoring live food recall alerts from government databases. The application integrates two APIs, supports voice input, and works offline as a Progressive Web App.

## Deployment

**Live Deployment:** [Vercel URL - to be added after deployment]
**GitHub Repository:** https://github.com/MarkMaravillas/SecurEAT

## Technologies Used

### Web Application
- **Frontend Framework**: React.js v19.2.8 with Vite v8.3.0
- **Styling**: Tailwind CSS v3.4.19
- **API 1**: OpenFoodFacts API (Product lookup)
- **API 2**: openFDA Food Enforcement API (Recall data)
- **Voice Input**: Web Speech API (Chrome/Edge)
- **PWA**: Service Worker + Web App Manifest

### Android Application
- **Language**: Kotlin
- **WebView**: Android WebView
- **Minimum SDK**: API 24 (Android 7.0)

## Features

### Digital Pantry Dashboard
- Add grocery items with **manual entry**
- Add items with **product search** from OpenFoodFacts API
- Add items using **voice input** (speech-to-text)
- View product details (brand, barcode, categories)
- Track inventory with add/remove functionality
- Visual alerts for items with active recalls

### Voice Input (NEW)
- **Speech-to-text** using Web Speech API
- Click microphone button to add items by voice
- **Supported browsers**: Chrome, Edge
- **Clear error message** for unsupported browsers
- **Permission handling** for microphone access

### Dual API Integration
- **OpenFoodFacts API**: Search products by name to get brand, barcode, and category information
- **openFDA API**: Fetch real-time food recall data from government database
- **Automatic Matching**: Pantry items are automatically matched against recall data using brand and product name
- **Data Flow**: User Input → OpenFoodFacts Lookup → Store Product Info → Match Against openFDA Recalls → Alert User

### Real-Time Recall Alerts
- Automatic matching of pantry items against recalls
- Visual warning badges on recalled items
- Display matching recall details (reason, date, classification)
- Refresh functionality for latest recall data

### PWA Features (NEW)
- **Installable as app** on desktop (Chrome/Edge) and mobile
- **Offline access** - Cached pages load without internet
- **Service worker** - Caches static assets for offline use
- **HTTPS enforced** - Secure communication via deployment platform
- **App shortcuts** - Quick access to Pantry and Recalls pages
- **Standalone mode** - Runs like a native application

### Responsive Design
- Mobile-friendly interface (≤ 768px)
- Tablet support (769px - 1024px)
- Desktop support (≥ 1025px)
- Explicit CSS media queries for documentation
- Touch-friendly interface

### Android WebView App
- Load web application in Android WebView
- Internal links stay in WebView
- External links open in browser
- Back navigation support
- Network configuration for emulator and physical devices

### Error Handling & Security
- **Offline detection** - Warning banner when network unavailable
- **API error handling** - Clear error messages with retry functionality
- **Input validation** - Sanitized user input
- **HTTPS enforced** - All API calls use HTTPS
- **No credentials** - Public APIs, no API keys required
- **No data storage** - Session-only, no personal information collected

## Getting Started

### Option 1: Use Deployed Application (Recommended)

1. **Visit the deployed application:** [Vercel URL - to be added after deployment]
2. The application will load in your browser
3. **Install as PWA:** Click address bar menu → "Install SecurEat"
4. All features are immediately available

### Option 2: Run Locally

### Prerequisites
- Node.js (v18 or higher)
- npm

### Web Application Installation

1. Navigate to the project directory:
```bash
cd C:\Users\Nard\source\SecurEat
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL displayed (typically http://localhost:5173)

### PWA Installation

**Desktop (Chrome/Edge):**
1. Open the application in Chrome or Edge
2. Click the address bar menu (⋮) or lock icon
3. Select "Install SecurEat" or "Add to Home Screen"
4. Confirm installation

**Mobile (Chrome/Edge):**
1. Open the application in Chrome or Edge on mobile
2. Tap the browser menu (⋮)
3. Select "Add to Home Screen" or "Install App"
4. Confirm installation

### Voice Input

**How to Use:**
1. Navigate to the My Pantry page
2. Click the 🎤 Voice button
3. Allow microphone permission when prompted
4. Speak the product name clearly
5. Item is automatically added to pantry

**Browser Support:**
- ✅ Chrome: Full support
- ✅ Edge: Full support
- ❌ Firefox: Not supported
- ❌ Safari: Not supported

### Offline Mode

The application includes a service worker that caches static assets:
- Pages load offline using cached data
- Offline warning banner appears when network unavailable
- API calls fail gracefully with error messages
- Reconnect to restore full functionality

### Android Application (Optional)

1. Open the project in Android Studio:
```
C:\Users\Nard\AndroidStudioProjects\SecurEat
```

2. Ensure the web development server is running with `--host` flag:
```bash
npm run dev -- --host
```

3. For Android Emulator:
   - The WebView will automatically use `http://10.0.2.2:5173`

4. For Physical Device:
   - Update the URL in MainActivity.kt to your computer's network IP
   - Example: `http://192.168.254.100:5173`

5. Build and run the app

## API Documentation

### OpenFoodFacts API
- **Endpoint**: `https://world.openfoodfacts.org/cgi/search.pl?search_terms={query}&json=1`
- **Documentation**: https://openfoodfacts.github.io/openfoodfacts-server/api/
- **Access**: Public (No authentication required)
- **Purpose**: Product lookup (brand, barcode, categories)

### openFDA Food Enforcement API
- **Endpoint**: `https://api.fda.gov/food/enforcement.json?limit=10&sort=report_date:desc`
- **Documentation**: https://open.fda.gov/apis/food/enforcement/
- **Access**: Public (No authentication required)
- **Rate Limit**: 240 requests/minute without API key
- **Purpose**: Food recall data

### API Integration Flow
```
User Input → OpenFoodFacts Lookup → Store Product Info → Match Against openFDA Recalls → Alert User
```

## Laboratory Activities

### Laboratory Activity 2
- ✅ Working main page and navigation
- ✅ Single API integration (openFDA)
- ✅ Loading and error states
- ✅ Public access authentication

### Midterm Laboratory Practical
- ✅ Dual API integration (OpenFoodFacts + openFDA)
- ✅ API data relationship and matching logic
- ✅ Responsive design with media queries
- ✅ Android WebView implementation
- ✅ Internal/external link handling
- ✅ Back navigation support
- ✅ Comprehensive documentation

### Final Project
- ✅ PWA implementation (manifest, service worker)
- ✅ Voice input feature (Web Speech API)
- ✅ Offline access with service worker caching
- ✅ HTTPS deployment
- ✅ Enhanced error handling and offline detection
- ✅ Security measures (input validation, HTTPS)
- ✅ Privacy practices (no data storage, no credentials)
- ✅ Comprehensive technical documentation
- ✅ User manual
- ✅ Video demonstration script

## Documentation

- **README.md** - This file
- **FINAL_DOCUMENTATION.md** - Complete Final Project technical documentation
- **USER_MANUAL.md** - User manual for end users
- **VIDEO_SCRIPT.md** - Video demonstration script
- **MIDTERM_DOCUMENTATION.md** - Midterm documentation
- **NETWORK_SETUP.md** - Network configuration for Android WebView
- **API_DOCUMENTATION.md** - Detailed API authentication documentation

## Security & Privacy

### Security Measures
- **HTTPS Enforced**: All API calls use HTTPS endpoints
- **Input Validation**: User input is sanitized and validated
- **No Credentials**: Both APIs use public access, no API keys or secrets
- **No Data Storage**: All data is session-only, cleared on refresh
- **Permission Handling**: Microphone permission requested only for voice input
- **Error Handling**: Comprehensive error handling prevents information leakage

### Privacy Policy
- **No Personal Data Collection**: No user accounts or personal information stored
- **No Tracking**: No analytics or user tracking
- **No Cookies**: No persistent cookies
- **Local Processing**: All processing happens client-side
- **Public APIs**: No credentials or secrets transmitted
- **Session-Only Data**: All data cleared when page refreshes or browser closes

## Project Structure

```
SecurEat/
├── src/
│   ├── App.jsx              # Main application with dual API integration, voice input, offline detection
│   ├── App.css              # Responsive CSS with media queries
│   ├── index.css            # Tailwind CSS imports
│   └── main.jsx             # React entry point + service worker registration
├── public/
│   ├── manifest.json        # PWA manifest
│   ├── sw.js               # Service worker for offline caching
│   ├── favicon.svg          # App icon
│   └── icons/               # PWA icons (if added)
├── dist/                    # Production build output (generated)
├── index.html               # HTML template with PWA meta tags
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.js           # Vite configuration
├── FINAL_DOCUMENTATION.md  # Final Project technical documentation
├── USER_MANUAL.md           # User manual
├── VIDEO_SCRIPT.md          # Video demonstration script
├── MIDTERM_DOCUMENTATION.md # Midterm documentation
├── NETWORK_SETUP.md         # Network configuration for Android WebView
├── API_DOCUMENTATION.md     # API authentication documentation
└── README.md                # This file
```

## References

1. OpenFoodFacts API Documentation: https://openfoodfacts.github.io/openfoodfacts-server/api/
2. openFDA Food Enforcement API Documentation: https://open.fda.gov/apis/food/enforcement/
3. React Documentation: https://react.dev/
4. Vite Documentation: https://vite.dev/
5. Tailwind CSS Documentation: https://tailwindcss.com/
6. Android WebView Documentation: https://developer.android.com/guide/webapps/webview

## License

This project is created for educational purposes.
