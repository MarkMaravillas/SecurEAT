# SecurEat - Midterm Laboratory Practical Documentation

## Screenshots

### Mobile Width (375px)
- [ ] Home page at mobile width
- [ ] Pantry page at mobile width
- [ ] Recalls page at mobile width

### Desktop Width (1024px+)
- [ ] Home page at desktop width
- [ ] Pantry page at desktop width
- [ ] Recalls page at desktop width

### Android WebView
- [ ] App loaded in Android WebView
- [ ] Navigation between pages in WebView
- [ ] External link handling in WebView
- [ ] Back navigation in WebView

### Error/Empty States
- [ ] Error state (API failure)
- [ ] Empty state (empty pantry)
- [ ] Empty state (no recalls)

---

## API Integration

### API 1: OpenFoodFacts API

**Purpose:** Look up product details (brand, barcode, categories) when adding items to pantry

**Endpoint:**
```
https://world.openfoodfacts.org/cgi/search.pl?search_terms={query}&json=1&page_size=5
```

**Authentication Method:** Public Access (No API Key Required)

**Request Fields:**
- `search_terms` - Product name to search
- `json` - Response format (JSON)
- `page_size` - Number of results to return

**Response Fields:**
- `product_name` - Name of the product
- `brands` - Brand name
- `code` - Barcode
- `categories_tags` - Product categories

### API 2: openFDA Food Enforcement API

**Purpose:** Fetch real-time food recall data from government database

**Endpoint:**
```
https://api.fda.gov/food/enforcement.json?limit=10&sort=report_date:desc
```

**Authentication Method:** Public Access (No API Key Required)

**Request Fields:**
- `limit` - Number of results to return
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

### API Relationship

The two APIs work together to provide comprehensive food safety monitoring:

1. **OpenFoodFacts API** - When a user adds an item to their pantry, the app searches OpenFoodFacts to get standardized product information (brand, barcode, categories).

2. **openFDA API** - The app continuously fetches the latest food recall notices from the government database.

3. **Integration** - The app matches pantry items against recall data using:
   - Product name similarity (partial string matching)
   - Brand name matching
   - Visual alerts when matches are found

**Flow:**
```
User Input → OpenFoodFacts Lookup → Store Product Info → Match Against openFDA Recalls → Alert User
```

---

## Responsive Design

### Media Queries

The application uses explicit CSS media queries to adapt to different screen sizes:

```css
/* Mobile devices (up to 768px) */
@media (max-width: 768px) {
  /* Navigation stacks vertically */
  nav .flex {
    flex-direction: column;
  }

  /* Grid layouts become single column */
  .grid-cols-3 {
    grid-template-columns: 1fr;
  }

  /* Smaller font sizes */
  h1 {
    font-size: 2rem;
  }
}

/* Tablet devices (769px to 1024px) */
@media (min-width: 769px) and (max-width: 1024px) {
  /* Grid layouts become 2 columns */
  .grid-cols-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop devices (1025px and above) */
@media (min-width: 1025px) {
  /* Full 3-column grid layouts */
  /* Standard desktop sizes */
}
```

### Breakpoints Used:
- **Mobile:** ≤ 768px
- **Tablet:** 769px - 1024px
- **Desktop:** ≥ 1025px

---

## Code Snippets

### API Request - OpenFoodFacts

```javascript
const searchProduct = async (query) => {
  if (!query.trim()) {
    setProductResults([])
    return
  }

  setSearchLoading(true)
  setSearchError(null)
  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=5`
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    setProductResults(data.products || [])
  } catch (err) {
    setSearchError(err.message)
    console.error('Error searching product:', err)
  } finally {
    setSearchLoading(false)
  }
}
```

### API Request - openFDA

```javascript
const fetchRecalls = async () => {
  setLoading(true)
  setError(null)
  try {
    const response = await fetch(
      'https://api.fda.gov/food/enforcement.json?limit=10&sort=report_date:desc'
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    setRecalls(data.results || [])
  } catch (err) {
    setError(err.message)
    console.error('Error fetching recalls:', err)
  } finally {
    setLoading(false)
  }
}
```

### Matching Logic

```javascript
const checkPantryAgainstRecalls = () => {
  const matchedItems = pantryItems.map(pantryItem => {
    const matchingRecalls = recalls.filter(recall => {
      const productName = pantryItem.name.toLowerCase()
      const brandName = pantryItem.brand.toLowerCase()
      const recallDescription = (recall.product_description || '').toLowerCase()
      const recallFirm = (recall.recalling_firm || '').toLowerCase()

      // Check for product name match
      const nameMatch = recallDescription.includes(productName) ||
        productName.includes(recallDescription.split(' ')[0])

      // Check for brand match
      const brandMatch = recallFirm.includes(brandName) ||
        brandName.includes(recallFirm)

      return nameMatch || brandMatch
    })

    return {
      ...pantryItem,
      matchingRecalls
    }
  })

  return matchedItems
}
```

### Responsive CSS

```css
/* Mobile devices (up to 768px) */
@media (max-width: 768px) {
  nav .flex {
    flex-direction: column;
  }

  .grid-cols-3 {
    grid-template-columns: 1fr;
  }

  h1 {
    font-size: 2rem;
  }
}
```

### WebView Setup (Kotlin)

```kotlin
class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.webView)

        // Configure WebView settings
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            loadWithOverviewMode = true
            useWideViewPort = true
        }

        // Set custom WebViewClient to handle navigation
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val url = request?.url.toString()

                // Handle internal links (keep in WebView)
                if (url?.startsWith("http://localhost") == true ||
                    url?.startsWith("http://10.0.2.2") == true) {
                    return false
                }

                // Handle external links (open in browser)
                if (url != null) {
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                    startActivity(intent)
                }
                return true
            }
        }

        // Load the web application
        webView.loadUrl("http://10.0.2.2:5173")
    }

    // Handle back navigation
    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}
```

### AndroidManifest.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Internet permission for WebView -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.SecurEat"
        android:usesCleartextTraffic="true">

        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

    </application>

</manifest>
```

---

## Project Links

### GitHub Repository:
```
https://github.com/MarkMaravillas/SecurEAT
```

### Google Drive Link:
```
[Insert Google Drive link with project files and video demonstration]
```

---

## Individual Member Contributions

### [Your Name]
- Integrated OpenFoodFacts API for product lookup
- Implemented matching logic between pantry items and recalls
- Added responsive CSS media queries
- Created Android WebView application
- Configured WebView for internal/external link handling
- Implemented back navigation in WebView
- Created documentation

### [Other Team Member Names]
- [Their contributions]

---

## Technology Stack

### Web Application
- **Frontend Framework:** React.js with Vite
- **Styling:** Tailwind CSS
- **API 1:** OpenFoodFacts API (Public Access)
- **API 2:** openFDA Food Enforcement API (Public Access)

### Android Application
- **Language:** Kotlin
- **WebView:** Android WebView
- **Minimum SDK:** API 24 (Android 7.0)
- **Target SDK:** API 37

---

## How to Run

### Web Application

1. Navigate to project directory:
   ```bash
   cd C:\Users\Nard\source\SecurEat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev -- --host
   ```
   (Use `--host` flag to make accessible from Android device)

4. Open browser to the URL shown (e.g., http://localhost:5173)

### Android Application

1. Open the project in Android Studio:
   ```
   C:\Users\Nard\AndroidStudioProjects\SecurEat
   ```

2. Ensure the web development server is running with `--host` flag

3. For Android Emulator:
   - The WebView will automatically use `http://10.0.2.2:5173` (emulator localhost)

4. For Physical Device:
   - Update the URL in MainActivity.kt to your computer's network IP
   - Example: `http://192.168.1.X:5173`

5. Build and run the app

---

## Testing Checklist

### Web Application
- [ ] OpenFoodFacts API returns product data
- [ ] openFDA API returns recall data
- [ ] Matching logic correctly identifies recalled items
- [ ] Responsive layout works on mobile (375px)
- [ ] Responsive layout works on tablet (768px)
- [ ] Responsive layout works on desktop (1024px+)
- [ ] Loading states display correctly
- [ ] Error states display correctly
- [ ] Empty states display correctly

### Android WebView
- [ ] WebView loads the web application
- [ ] Navigation between pages works in WebView
- [ ] Internal links stay in WebView
- [ ] External links open in browser
- [ ] Back button navigation works
- [ ] App works on Android Emulator
- [ ] App works on physical device (if tested)

---

## Video Demonstration

The video demonstration should include:

1. **Web Application in Browser**
   - Show the app at mobile width
   - Show the app at desktop width
   - Demonstrate adding items to pantry with OpenFoodFacts lookup
   - Show matching logic with recall alerts
   - Demonstrate error state (disconnect network)
   - Demonstrate empty state

2. **Android WebView**
   - Show app loading in WebView
   - Demonstrate navigation between pages
   - Show external link handling
   - Demonstrate back navigation
   - Show responsive design in WebView

3. **API Integration**
   - Explain how the two APIs work together
   - Show the matching process
   - Display recall alerts

---

## Limitations

- No user authentication system
- No data persistence (session-only)
- Single-user application
- Matching uses basic string matching (may have false positives/negatives)
- WebView requires network access to local dev server
- No offline functionality
- No push notifications

---

## Future Enhancements

- Backend integration with MongoDB and Node.js
- User authentication and multi-user support
- Enhanced matching algorithm with fuzzy matching
- Barcode scanning with camera
- Data persistence with database
- Push notifications for critical recalls
- Offline functionality with service workers
- Production deployment

---

## References

1. OpenFoodFacts API Documentation: https://openfoodfacts.github.io/openfoodfacts-server/api/
2. openFDA Food Enforcement API Documentation: https://open.fda.gov/apis/food/enforcement/
3. React Documentation: https://react.dev/
4. Android WebView Documentation: https://developer.android.com/guide/webapps/webview
5. Tailwind CSS Documentation: https://tailwindcss.com/
