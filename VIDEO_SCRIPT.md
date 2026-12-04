# SecurEat - Video Demonstration Script

## Video Information
- **Duration:** 5-7 minutes
- **Purpose:** Demonstrate all Final Project requirements
- **Format:** Screen recording with voice narration

## Script

### Introduction (30 seconds)

**Visual:** SecurEat home page in browser at desktop width
**Audio:** "Hello, I'm [Your Name], and this is SecurEat, a food safety assistant that helps track grocery inventory and provides real-time food recall alerts."

**Visual:** Show full home page with navigation, feature cards
**Audio:** "The application automatically cross-references your grocery items with live government food safety data to keep you and your family safe from contaminated food products."

### Core Features - Pantry (1 minute)

**Visual:** Click "My Pantry" navigation button
**Audio:** "Let me show you the core features. First, the digital pantry where you manage your grocery inventory."

**Visual:** Type "milk" in the search box, wait for suggestions to appear
**Audio:** "When adding items, you can type the product name or search our product database for detailed information."

**Visual:** Click on a product suggestion, then click "Add This Product"
**Audio:** "I'll select this milk product which includes the brand and barcode information for more accurate recall matching."

**Visual:** Item appears in pantry list with brand and barcode
**Audio:** "The item is now added to my inventory with all the product details stored for precise matching against recall notices."

### Voice Input Feature (1 minute)

**Visual:** Point to the 🎤 Voice button
**Audio:** "One of the key new features is voice input. You can add items using speech-to-text."

**Visual:** Click the microphone button
**Audio:** "I'll click the microphone button to start voice input."

**Visual:** Wait for "Listening..." status, then speak clearly
**Audio:** "Allowing microphone permission... now I'll speak a product name clearly: 'chicken breast'"

**Visual:** Item automatically added to pantry
**Audio:** "The speech is converted to text and the item is automatically added to my pantry. This feature works in Chrome and Edge browsers."

**Visual:** Show error message if testing in unsupported browser (optional)
**Audio:** "Voice input provides a quick and hands-free way to add items to your inventory."

### API Integration (1 minute)

**Visual:** Navigate to Recalls page, show recall cards
**Audio:** "Now let me show how the two APIs work together. This is the Recalls page showing data from the openFDA Food Enforcement API."

**Visual:** Point to API information box at top of page
**Audio:** "We use two related APIs: openFDA for official government recall data, and OpenFoodFacts for product information."

**Visual:** Scroll through recall cards
**Audio:** "The openFDA API provides real-time food recall notices with product details, recalling firms, recall reasons, and classification levels."

**Visual:** Show pantry page with recall alerts
**Audio:** "When you add items using OpenFoodFacts search, we get standardized brand and barcode data, which enables accurate matching against these recall notices."

**Visual:** Point to a pantry item with ⚠️ RECALL ALERT
**Audio:** "Here you can see one of my pantry items has a recall alert because it matches a recall in the database. The matching logic compares product names and brands to identify potential risks."

### PWA Features (1 minute)

**Visual:** Click address bar menu, show "Install SecurEat" option
**Audio:** "SecurEat is a Progressive Web App, which means you can install it as a standalone application."

**Visual:** Click "Install SecurEat"
**Audio:** "I'll install it now by clicking Install SecurEat."

**Visual:** Wait for installation, then show it running as standalone app
**Audio:** "The app now runs in its own window without the browser interface, just like a native application."

**Visual:** Disconnect network (turn off WiFi or use DevTools)
**Audio:** "Now let me demonstrate offline capability. I'll disconnect from the network."

**Visual:** Refresh the page, show it still loads (cached)
**Audio:** "Even offline, the app still loads because the service worker caches static assets. You can view your pantry and cached recall data."

**Visual:** Show offline warning banner
**Audio:** "The offline warning banner appears to let you know you're offline. API calls won't work offline, but cached data remains accessible."

**Visual:** Reconnect network, refresh, show warning gone
**Audio:** "When I reconnect, all features are restored automatically."

### Error Handling (30 seconds)

**Visual:** Simulate error by setting network to Offline in DevTools, click Refresh on Recalls page
**Audio:** "The application includes comprehensive error handling. If network requests fail, clear error messages are displayed."

**Visual:** Show error message, then click "Try Again" button
**Audio:** "The Try Again button allows users to retry failed requests, ensuring the app can recover from temporary network issues."

**Visual:** Show empty pantry (remove all items)
**Audio:** "Empty states are also handled gracefully with clear messaging when there's no data to display."

### Conclusion (30 seconds)

**Visual:** Show app running in browser at mobile width (resize browser)
**Audio:** "The application is fully responsive, working seamlessly on both mobile and desktop devices."

**Visual:** Show summary of all features (scroll through app)
**Audio:** "SecurEat provides a complete food safety solution with dual API integration, voice input, PWA installation, offline access, and comprehensive error handling - all implemented with security best practices using public APIs with no credentials required."

**Visual:** Show browser URL bar with HTTPS
**Audio:** "The application is deployed on Vercel with automatic HTTPS, ensuring secure communication. All data is processed client-side with no personal information stored."

**Visual:** End screen with "Thank you for watching"
**Audio:** "Thank you for watching this demonstration of SecurEat, your smart food safety assistant."

## Pre-Recording Checklist

### Setup
- [ ] Ensure dev server is running: `npm run dev`
- [ ] Application loaded in browser at localhost:5173
- [ ] Test all features work correctly
- [ ] Prepare browser window for recording (desktop width)
- [ ] Test voice input with microphone

### During Recording
- [ ] Keep browser at desktop width initially
- [ ] Wait for API calls to complete before proceeding
- [ ] Speak clearly for voice input demo
- [ ] Don't rush - allow time for actions to complete
- [ ] Show error messages if they appear
- [ ] Keep audio narration clear and steady

### Screenshots to Mention
During the video, mention these can be seen in the documentation:
- Mobile width screenshots (375px)
- Desktop width screenshots (1024px+)
- Android WebView screenshots
- Error state screenshots
- Empty state screenshots

## Recording Tips

### Screen Recording Tools
- Windows Game Bar: Win + G
- OBS Studio (more control)
- Loom (simple, good audio)
- Microsoft PowerPoint (insert → screen recording)

### Audio Quality
- Use a good microphone
- Record in a quiet environment
- Speak clearly and at a moderate pace
- Avoid background noise

### Video Quality
- Record at 1080p or higher
- 30 fps is sufficient
- Ensure the recording area is clean (close unnecessary tabs)
- Use a consistent recording area

### Editing (Optional)
- Add text overlays for key features
- Highlight microphone button during voice demo
- Add transition between sections
- Keep it simple - unedited is acceptable

## Key Points to Emphasize

1. **Dual API Integration** - Show how OpenFoodFacts and openFDA work together
2. **Voice Input** - Demonstrate speech-to-text adding items
3. **PWA Installation** - Show installing as standalone app
4. **Offline Access** - Demonstrate cached content loading offline
5. **Security** - Mention HTTPS and no credentials
6. **Responsive Design** - Show at mobile width briefly
7. **Error Handling** - Show error messages and recovery

## Post-Recording

After recording:
1. Watch the video to ensure all required features are shown
2. Check audio is clear and understandable
3. Verify timing is 5-7 minutes
4. Save as MP4 format
5. Upload to Google Drive folder
6. Add link to submission PDF

## Notes

- The video should be **5-7 minutes** maximum
- **Mention the deployment URL** in the audio or as text overlay
- **Show HTTPS** in the URL bar to demonstrate security
- **All requirements must be visibly demonstrated**
- **Keep it professional and clear**

## Alternative Script (Shorter Version)

If time is tight, condense to 5 minutes:

**00:00-00:30:** Introduction + Home page
**00:30-01:30:** Pantry + product search + voice input
**01:30-02:30:** Recalls page + API explanation + matching
**02:30-03:30:** PWA installation + offline demo
**03:30-04:00:** Error handling + conclusion

Remember: The video must demonstrate:
- Installation as PWA
- Both APIs working
- Offline behavior
- Voice input
- Error handling
