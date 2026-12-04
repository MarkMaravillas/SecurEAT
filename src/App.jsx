import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [recalls, setRecalls] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [pantryItems, setPantryItems] = useState([])
  const [productSearch, setProductSearch] = useState('')
  const [productResults, setProductResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isListening, setIsListening] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)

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

  useEffect(() => {
    fetchRecalls()
  }, [])

  // Search product using OpenFoodFacts API
  const searchProduct = async (query) => {
    if (!query.trim()) {
      setProductResults([])
      return
    }

    setSearchLoading(true)
    setSearchError(null)
    try {
      // OpenFoodFacts API - Public access (no API key required)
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

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      searchProduct(productSearch)
    }, 500)

    return () => clearTimeout(timer)
  }, [productSearch])

  // Add item to pantry
  const addPantryItem = (itemName, productDetails = null) => {
    if (itemName.trim()) {
      const newItem = {
        id: Date.now(),
        name: itemName,
        date: new Date().toLocaleDateString(),
        brand: productDetails?.brands || 'Unknown',
        barcode: productDetails?.code || null,
        categories: productDetails?.categories_tags || []
      }
      setPantryItems([...pantryItems, newItem])
      setProductSearch('')
      setProductResults([])
      setSelectedProduct(null)
    }
  }


  const removePantryItem = (id) => {
    setPantryItems(pantryItems.filter(item => item.id !== id))
  }

  // Voice input using Web Speech API
  const startVoiceInput = () => {
    // Check for browser support
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input is not supported in this browser. Please use Chrome or Edge for voice input feature.')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      // Add the transcribed text to pantry
      addPantryItem(transcript)
    }

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error)
      setIsListening(false)
      alert('Voice input error: ' + event.error)
    }

    recognition.start()
  }

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Check if pantry items match any recalls
  const checkPantryAgainstRecalls = () => {
    const matchedItems = pantryItems.map(pantryItem => {
      const matchingRecalls = recalls.filter(recall => {
        const productName = pantryItem.name.toLowerCase()
        const brandName = pantryItem.brand.toLowerCase()
        const recallDescription = (recall.product_description || '').toLowerCase()
        const recallFirm = (recall.recalling_firm || '').toLowerCase()

        // Check for product name match
        const nameMatch = recallDescription.includes(productName) || productName.includes(recallDescription.split(' ')[0])

        // Check for brand match
        const brandMatch = recallFirm.includes(brandName) || brandName.includes(recallFirm)

        return nameMatch || brandMatch
      })

      return {
        ...pantryItem,
        matchingRecalls
      }
    })

    return matchedItems
  }

  const pantryWithMatches = checkPantryAgainstRecalls()

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
            {/* Offline warning banner */}
            {!isOnline && (
              <div className="bg-yellow-100 border-b border-yellow-300 p-3 text-center">
                <p className="text-sm text-yellow-800">
                  ⚠️ You are offline. Some features may not work. Reconnect to access all features.
                </p>
              </div>
            )}
            {/* Navigation */}
            <nav className="bg-white shadow-lg">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-green-600">🛡️ SecurEat</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setCurrentPage('home')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'home' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      Home
                    </button>
                    <button
                      onClick={() => setCurrentPage('pantry')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'pantry' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      My Pantry
                    </button>
                    <button
                      onClick={() => setCurrentPage('recalls')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'recalls' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      Recalls
                    </button>
                  </div>
                </div>
              </div>
            </nav>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center">
                <h1 className="text-5xl font-bold text-gray-900 mb-6">
                  Your Smart Food Safety Assistant
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                  SecurEat automatically cross-references your grocery inventory with live government food safety updates to keep your family safe from contaminated food products.
                </p>
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => setCurrentPage('pantry')}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Start Managing Your Pantry
                  </button>
                  <button
                    onClick={() => setCurrentPage('recalls')}
                    className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-colors"
                  >
                    View Recent Recalls
                  </button>
                </div>
              </div>

              {/* Features Section */}
              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">📦</div>
                  <h3 className="text-xl font-semibold mb-2">Digital Pantry</h3>
                  <p className="text-gray-600">Log and track your grocery inventory with our easy-to-use digital pantry dashboard.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-semibold mb-2">Real-Time Alerts</h3>
                  <p className="text-gray-600">Get instant notifications when items in your pantry are subject to food recalls.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl mb-4">🏥</div>
                  <h3 className="text-xl font-semibold mb-2">Safety Advisor</h3>
                  <p className="text-gray-600">Receive disposal instructions and health guidance for recalled products.</p>
                </div>
              </div>

              {/* How It Works Section */}
              <div className="mt-16 bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How the APIs Work Together</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-green-600 mb-3">🔍 OpenFoodFacts API</h3>
                    <p className="text-gray-600 mb-3">
                      When you add an item to your pantry, we search the OpenFoodFacts database to get:
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>Product name and brand</li>
                      <li>Barcode information</li>
                      <li>Product categories</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-red-600 mb-3">⚠️ openFDA API</h3>
                    <p className="text-gray-600 mb-3">
                      We continuously monitor the openFDA Food Enforcement database for:
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>Latest food recall notices</li>
                      <li>Contamination details</li>
                      <li>Recall reasons and dates</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-center text-blue-800 font-medium">
                    <strong>Integration:</strong> Your pantry items are automatically matched against recall data using brand and product name to alert you of potential risks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )

      case 'pantry':
        return (
          <div className="min-h-screen bg-gray-50">
            {/* Offline warning banner */}
            {!isOnline && (
              <div className="bg-yellow-100 border-b border-yellow-300 p-3 text-center">
                <p className="text-sm text-yellow-800">
                  ⚠️ You are offline. Some features may not work. Reconnect to access all features.
                </p>
              </div>
            )}
            <nav className="bg-white shadow-lg">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-green-600">🛡️ SecurEat</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setCurrentPage('home')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'home' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      Home
                    </button>
                    <button
                      onClick={() => setCurrentPage('pantry')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'pantry' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      My Pantry
                    </button>
                    <button
                      onClick={() => setCurrentPage('recalls')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'recalls' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      Recalls
                    </button>
                  </div>
                </div>
              </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-8">My Digital Pantry</h1>

              {/* API Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                <p className="text-sm text-blue-800">
                  <strong>API Source:</strong> OpenFoodFacts API (Public Access - No API Key Required)
                </p>
                <p className="text-sm text-blue-800 mt-1">
                  <strong>Endpoint:</strong> https://world.openfoodfacts.org/cgi/search.pl
                </p>
                <p className="text-sm text-blue-800 mt-1">
                  <strong>Integration:</strong> Search products by name to get brand, barcode, and category information
                </p>
              </div>

              {/* Add Item Form with Product Search */}
              <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
                <div className="space-y-4">
                  <div className="flex space-x-4">
                    <input
                      type="text"
                      id="newItem"
                      placeholder="Search product name (e.g., Organic Milk, Chicken Breast)"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          addPantryItem(e.target.value)
                          e.target.value = ''
                        }
                      }}
                    />
                    <button
                      onClick={startVoiceInput}
                      disabled={isListening}
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                        isListening
                          ? 'bg-red-100 text-red-700 border-2 border-red-300'
                          : 'bg-blue-100 text-blue-700 border-2 border-blue-300 hover:bg-blue-200'
                      }`}
                      title="Voice input (Chrome/Edge only)"
                    >
                      🎤 {isListening ? 'Listening...' : 'Voice'}
                    </button>
                    <button
                      onClick={() => {
                        const input = document.getElementById('newItem')
                        addPantryItem(input.value)
                        input.value = ''
                      }}
                      className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      Add Item
                    </button>
                  </div>

                  {/* Product Search Results */}
                  {searchLoading && (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600">Searching products...</p>
                    </div>
                  )}

                  {searchError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-sm text-red-700">Error: {searchError}</p>
                    </div>
                  )}

                  {productResults.length > 0 && (
                    <div className="border-t pt-4">
                      <p className="text-sm font-medium text-gray-700 mb-3">Suggested products:</p>
                      <div className="space-y-2">
                        {productResults.map((product, index) => (
                          <div
                            key={index}
                            className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                            onClick={() => {
                              setSelectedProduct(product)
                              setProductSearch(product.product_name)
                              setProductResults([])
                            }}
                          >
                            <p className="font-medium text-gray-900">{product.product_name}</p>
                            <p className="text-sm text-gray-600">Brand: {product.brands || 'Unknown'}</p>
                            {product.code && (
                              <p className="text-xs text-gray-500">Barcode: {product.code}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProduct && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-green-800">Selected: {selectedProduct.product_name}</p>
                      <p className="text-xs text-green-700">Brand: {selectedProduct.brands}</p>
                      <button
                        onClick={() => {
                          addPantryItem(selectedProduct.product_name, selectedProduct)
                        }}
                        className="mt-2 bg-green-600 text-white px-4 py-1 rounded text-sm hover:bg-green-700"
                      >
                        Add This Product
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Pantry Items List */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Your Inventory ({pantryItems.length} items)</h2>
                  {pantryItems.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Your pantry is empty. Add items above to get started!</p>
                  ) : (
                    <ul className="space-y-3">
                      {pantryWithMatches.map(item => (
                        <li
                          key={item.id}
                          className={`flex justify-between items-center p-4 rounded-lg ${
                            item.matchingRecalls.length > 0
                              ? 'bg-red-50 border-2 border-red-300'
                              : 'bg-gray-50'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-gray-900">{item.name}</p>
                              {item.matchingRecalls.length > 0 && (
                                <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                                  ⚠️ RECALL ALERT
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">Brand: {item.brand}</p>
                            {item.barcode && (
                              <p className="text-xs text-gray-500">Barcode: {item.barcode}</p>
                            )}
                            <p className="text-xs text-gray-500">Added: {item.date}</p>
                            {item.matchingRecalls.length > 0 && (
                              <div className="mt-2 bg-red-100 p-2 rounded">
                                <p className="text-xs font-semibold text-red-800">
                                  {item.matchingRecalls.length} matching recall(s) found
                                </p>
                                <p className="text-xs text-red-700 mt-1">
                                  Reason: {item.matchingRecalls[0].reason_for_recall}
                                </p>
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => removePantryItem(item.id)}
                            className="text-red-600 hover:text-red-800 font-medium ml-4"
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )

      case 'recalls':
        return (
          <div className="min-h-screen bg-gray-50">
            {/* Offline warning banner */}
            {!isOnline && (
              <div className="bg-yellow-100 border-b border-yellow-300 p-3 text-center">
                <p className="text-sm text-yellow-800">
                  ⚠️ You are offline. Some features may not work. Reconnect to access all features.
                </p>
              </div>
            )}
            <nav className="bg-white shadow-lg">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-green-600">🛡️ SecurEat</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setCurrentPage('home')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'home' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      Home
                    </button>
                    <button
                      onClick={() => setCurrentPage('pantry')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'pantry' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      My Pantry
                    </button>
                    <button
                      onClick={() => setCurrentPage('recalls')}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'recalls' ? 'text-green-600 bg-green-50' : 'text-gray-700 hover:text-green-600'}`}
                    >
                      Recalls
                    </button>
                  </div>
                </div>
              </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-gray-900">Food Recalls</h1>
                <button
                  onClick={fetchRecalls}
                  disabled={loading}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400"
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </button>
              </div>

              {/* API Info */}
              <div className="space-y-4 mb-8">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>API Source 1:</strong> openFDA Food Enforcement API (Public Access - No API Key Required)
                  </p>
                  <p className="text-sm text-blue-800 mt-1">
                    <strong>Endpoint:</strong> https://api.fda.gov/food/enforcement.json
                  </p>
                  <p className="text-sm text-blue-800 mt-1">
                    <strong>Purpose:</strong> Fetches real-time food recall data from government database
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    <strong>API Source 2:</strong> OpenFoodFacts API (Public Access - No API Key Required)
                  </p>
                  <p className="text-sm text-green-800 mt-1">
                    <strong>Endpoint:</strong> https://world.openfoodfacts.org/cgi/search.pl
                  </p>
                  <p className="text-sm text-green-800 mt-1">
                    <strong>Purpose:</strong> Look up product details (brand, barcode, categories) when adding items to pantry
                  </p>
                </div>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="bg-white p-8 rounded-xl shadow-md text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading recall data...</p>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h3>
                  <p className="text-red-700 mb-4">{error}</p>
                  <button
                    onClick={fetchRecalls}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* Recalls List */}
              {!loading && !error && recalls.length > 0 && (
                <div className="space-y-6">
                  {recalls.map((recall, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-500">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{recall.product_description || 'Unknown Product'}</h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Brand: {recall.recalling_firm || 'Unknown'} | Code: {recall.code_info || 'N/A'}
                          </p>
                        </div>
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                          {recall.status || 'Recall'}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p><strong>Reason:</strong> {recall.reason_for_recall || 'Not specified'}</p>
                        <p><strong>Report Date:</strong> {recall.report_date || 'N/A'}</p>
                        <p><strong>Classification:</strong> {recall.classification || 'N/A'}</p>
                        {recall.recall_initiation_date && (
                          <p><strong>Recall Initiation:</strong> {recall.recall_initiation_date}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!loading && !error && recalls.length === 0 && (
                <div className="bg-white p-8 rounded-xl shadow-md text-center">
                  <p className="text-gray-600">No recall data available at this time.</p>
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return renderPage()
}

export default App
