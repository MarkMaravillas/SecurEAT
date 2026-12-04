# SecurEat User Manual

## Getting Started

### Accessing the Application

1. **Open your web browser** (Chrome or Edge recommended for full functionality)
2. **Navigate to:** [Deployment URL - to be filled after deployment]
3. **The home page will load** displaying the SecurEat interface

### System Requirements

**Browser Requirements:**
- Chrome 90+ (recommended - full feature support)
- Edge 90+ (recommended - full feature support)
- Firefox 85+ (core features only, no voice input)
- Safari 14+ (core features only, no voice input)

**Device Requirements:**
- Desktop: Windows, macOS, Linux
- Mobile: Android (Chrome/Edge), iOS (Chrome/Edge)
- Internet connection required for full functionality

## Features Overview

SecurEat is a food safety assistant that helps you:
- Track your grocery inventory
- Get real-time alerts for food recalls
- Use voice input to add items quickly
- Install as a standalone app
- Work offline with cached data

## Navigation

The application has three main pages accessible via the navigation bar:

1. **Home** - Introduction and feature overview
2. **My Pantry** - Manage your grocery inventory
3. **Recalls** - View latest food recall notices

Click any navigation button to switch between pages.

## Adding Items to Your Pantry

### Method 1: Manual Entry

1. Navigate to **My Pantry** page
2. In the "Add New Item" section, type a product name in the text input
3. Click the **Add Item** button
4. The item will appear in your inventory below

### Method 2: Product Search (Recommended)

1. Navigate to **My Pantry** page
2. Start typing a product name in the search box
3. Wait 1-2 seconds for suggestions to appear
4. Click on a suggested product to select it
5. Click **Add This Product** button
6. The item will be added with brand and barcode information

**Benefits of Product Search:**
- More accurate recall matching (uses brand name)
- Includes barcode information
- Standardized product data

### Method 3: Voice Input (Chrome/Edge Only)

1. Navigate to **My Pantry** page
2. Click the **🎤 Voice** button next to the input field
3. **Allow microphone permission** when prompted (first time only)
4. Wait for "Listening..." status
5. Speak the product name clearly (e.g., "organic milk")
6. Wait for speech to be processed
7. The item will be automatically added to your pantry

**Browser Compatibility:**
- ✅ Chrome: Full support
- ✅ Edge: Full support
- ❌ Firefox: Not supported
- ❌ Safari: Not supported

**Tips for Voice Input:**
- Speak clearly and at a normal pace
- Use simple product names
- One item at a time
- Quiet environment improves accuracy

## Viewing Food Recalls

1. Navigate to **Recalls** page
2. The 10 most recent food recall notices will display
3. Each recall card shows:
   - Product description
   - Brand/company name
   - Recall reason
   - Report date
   - Classification level

### Refreshing Recall Data

Click the **Refresh** button at the top of the Recalls page to fetch the latest recall data from the government database.

## Understanding Recall Alerts

When you add items to your pantry, SecurEat automatically checks them against food recall notices.

### When a Match is Found:

- The pantry item will show a **⚠️ RECALL ALERT** badge
- The item will be highlighted with a red border and background
- Number of matching recalls will be displayed
- Recall reason will be shown

### What to Do If an Item Has a Recall Alert:

1. Review the recall reason
2. Check if you have the affected batch/lot number
3. Follow the disposal instructions from the manufacturer
4. Contact the manufacturer for refund if applicable
5. Remove the item from your pantry for safety

### Matching Accuracy

The matching uses basic string matching (product name and brand). This may produce:
- **False positives:** Items flagged for recalls that don't apply to your specific product
- **False negatives:** Items not flagged despite being recalled

**Recommendation:** Always verify recall details with official sources before taking action.

## Removing Items from Pantry

1. Navigate to **My Pantry** page
2. Find the item you want to remove
3. Click the **Remove** button next to the item
4. The item will be deleted from your inventory

## Installing as a Progressive Web App (PWA)

### Desktop Installation (Chrome/Edge)

1. Open the application in Chrome or Edge
2. Click the address bar menu (⋮) or lock icon
3. Select **"Install SecurEat"** or **"Add to Home Screen"**
4. Confirm the installation
5. The app will launch in its own window
6. It will appear in your applications list

### Mobile Installation (Chrome/Edge)

1. Open the application in Chrome or Edge on your mobile device
2. Tap the browser menu (⋮) or "..." button
3. Select **"Add to Home Screen"** or **"Install App"**
4. Confirm the installation
5. The app icon will appear on your home screen
6. Tap the icon to launch as a standalone app

### PWA Benefits

- Runs like a native application
- Works offline (with cached data)
- Faster loading
- Full-screen experience
- App shortcuts for quick access

## Using Offline Mode

### What Works Offline

When you lose internet connection:
- The app will continue to load (cached pages)
- Your pantry items will still be visible
- Cached recall data will be displayed
- Offline warning banner will appear

### What Doesn't Work Offline

- API calls will fail (new data won't load)
- Product search won't work
- Refresh button won't fetch new data
- Voice input won't work

### Reconnecting

1. Reconnect to the internet
2. Refresh the page
3. The offline warning will disappear
- All features will be restored

## Error Messages

### "Voice input is not supported in this browser"

**Meaning:** Your browser doesn't support the Web Speech API

**Solution:** Use Chrome or Edge for voice input, or use manual entry

### "Failed to fetch" or Network Errors

**Meaning:** Cannot connect to the API servers

**Solutions:**
- Check your internet connection
- Refresh the page
- Try again later (server may be down)

### "You are offline"

**Meaning:** No internet connection detected

**Solutions:**
- Check your internet connection
- Reconnect to restore full functionality

## Data Privacy

### Data Storage

- All data is stored **session-only** (in browser memory)
- Data is **cleared when you refresh the page or close the browser**
- No data is sent to external servers except the public APIs
- No personal information is collected or stored

### Permissions

**Microphone Permission:**
- Only requested when you click the Voice button
- Only used for speech-to-text processing
- Voice data is not stored or transmitted
- Permission can be revoked in browser settings

### What We Collect

- Nothing - we don't collect any personal data
- No tracking or analytics
- No cookies
- No user accounts or authentication

## Tips for Best Results

### Adding Items

- Use product search for more accurate recall matching
- Include brand name when possible
- Use voice input for quick entry (Chrome/Edge)
- Remove items you no longer have

### Checking Recalls

- Refresh regularly for latest recall data
- Verify recall details with official sources
- Act quickly on serious recalls (Class I)
- Keep your pantry up to date

### PWA Usage

- Install as an app for better experience
- Use offline mode when internet is unavailable
- Use app shortcuts for quick access to Pantry and Recalls

## Troubleshooting

### App Won't Install as PWA

**Problem:** "Add to Home Screen" option not available

**Solutions:**
- Ensure using Chrome or Edge
- Ensure site is served over HTTPS
- Refresh the page and try again
- Check if manifest.json is accessible

### Voice Input Doesn't Work

**Problem:** Microphone button shows error

**Solutions:**
- Ensure using Chrome or Edge
- Check if microphone permission was denied
- Allow microphone in browser settings
- Try refreshing the page

### Pages Not Loading

**Problem:** Blank screen or loading error

**Solutions:**
- Refresh the page
- Check internet connection
- Clear browser cache
- Try a different browser

### Recall Data Not Loading

**Problem:** Recalls page shows no data or error

**Solutions:**
- Click the Refresh button
- Check internet connection
- Try again later (API may be down)
- Check if offline mode is active

## Getting Help

If you encounter issues not covered in this manual:

1. Check the technical documentation
2. Verify your browser is supported
3. Ensure you have internet connection
4. Try refreshing the page
5. Try a different browser

## Keyboard Shortcuts

- **Enter key** - Add item when typing in input field
- **Escape key** - May cancel voice input (if supported)

## Accessibility

### Screen Readers

The application uses semantic HTML which should be compatible with most screen readers.

### Keyboard Navigation

- Tab key - Navigate through interactive elements
- Enter key - Activate buttons and links
- Arrow keys - Navigate within lists

### Color Contrast

Colors meet WCAG AA standards for accessibility:
- Green text on white background
- Red alerts for important information
- High contrast for all text

## Summary

SecurEat is designed to be simple and intuitive:
- Add items to your pantry (manual, search, or voice)
- View food recalls automatically
- Install as an app for convenience
- Use offline when needed
- Keep your family safe from food recalls

For technical details, architecture, and API information, see the **Final Technical Documentation**.
