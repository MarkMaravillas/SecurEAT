# Network Setup for Android WebView

## Important: Running the Web App for Android WebView

To run the SecurEat web application in the Android WebView, you need to make the development server accessible from your Android device or emulator.

## Step 1: Start the Dev Server with Host Flag

Instead of running `npm run dev`, run:

```bash
npm run dev -- --host
```

This makes the server accessible from your local network, not just localhost.

## Step 2: Find Your Computer's IP Address

### Windows:
1. Open Command Prompt
2. Run: `ipconfig`
3. Look for "IPv4 Address" under your network adapter
4. It will look like: `192.168.1.X` or `192.168.0.X`

### For Android Emulator:
- Use the default URL in MainActivity.kt: `http://10.0.2.2:5173`
- `10.0.2.2` is the special IP that maps to your computer's localhost in the emulator

### For Physical Android Device:
1. Find your computer's IP address (see above)
2. Edit `MainActivity.kt` line:
   ```kotlin
   webView.loadUrl("http://YOUR_IP_HERE:5173")
   ```
   Example: `webView.loadUrl("http://192.168.1.100:5173")`
3. Make sure your phone and computer are on the same Wi-Fi network

## Step 3: Verify Network Access

1. Open your browser on your phone
2. Try to access: `http://YOUR_COMPUTER_IP:5173`
3. If it loads, the WebView will work
4. If it doesn't, check:
   - Firewall settings (allow port 5173)
   - Both devices on same network
   - Dev server is running with `--host` flag

## Firewall Settings (Windows)

If the connection doesn't work, you may need to allow Node.js through Windows Firewall:

1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Defender Firewall"
3. Find "Node.js" or add it
4. Check both "Private" and "Public" networks
5. Click OK

## Troubleshooting

**Problem:** WebView shows "ERR_CONNECTION_REFUSED" or similar error

**Solution:**
- Make sure `npm run dev -- --host` is running
- Check that the IP address is correct
- Verify both devices are on same network
- Check firewall settings

**Problem:** WebView shows blank page

**Solution:**
- Check if the web app loads in browser on your phone
- Verify JavaScript is enabled in WebView settings (it is by default)
- Check console logs in Android Studio for errors

**Problem:** Changes to web app don't show in WebView

**Solution:**
- The WebView should auto-refresh if you have hot module replacement enabled
- If not, close and reopen the WebView app
- Or manually refresh by adding a refresh button to the web app
