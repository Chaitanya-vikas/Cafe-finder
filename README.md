# 🗺️ Place Finder

A modern, interactive web application to discover amazing places near you using Google Places API.

## Features

✨ **Key Features:**
- 🔍 Search nearby places by category (Cafes, Parks, Restaurants, etc.)
- 💖 Save your favorite places locally
- ⭐ Filter places by rating (4.0+)
- 📱 Fully responsive design
- 🎨 Premium dark theme with elegant UI
- 🔔 Real-time notifications
- 🌐 Geolocation support

## Files

- `index.html` - Main HTML structure
- `styles.css` - Modern styling and animations
- `app.js` - Clean JavaScript logic
- `README.md` - Documentation

## How to Use

1. **Open the app** in a modern web browser
2. **Click "Find Places"** to search nearby locations
3. **Swipe right** (or click the right side of a card) to save a place
4. **Click "Saved"** to view your saved places
5. **Use filters** to find highly-rated places
6. **Clear All** to reset saved places

## Troubleshooting

### Results Not Showing?

**Check these things:**

1. **Browser Console (Press F12)**
   - Look for error messages
   - Check network tab for API responses

2. **Location Permission**
   - Allow location access when browser asks
   - Or the app uses default location (New York)

3. **API Key**
   - The API key is included in the code
   - Make sure you have internet connection

4. **Browser Compatibility**
   - Use Chrome, Firefox, Safari, or Edge
   - Mobile browsers work too!

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "No places found" | Try a different category or location |
| API error | Check internet connection, refresh page |
| Results loading forever | Wait longer, some queries take time |
| Cards not appearing | Open browser console (F12), check for errors |

## Browser Requirements

- Modern browser with ES6 support
- JavaScript enabled
- Internet connection required
- Location permission (optional, has fallback)

## Technical Details

**API Used:** Google Places API (Nearby Search)

**Key Dependencies:**
- HammerJS for touch gestures
- Font Awesome for icons
- Google Fonts for typography

**Data Storage:**
- LocalStorage for saved places
- LocalStorage for cached location (10 minutes)

## Tips for Better Results

1. 🌍 Make sure location permission is enabled
2. 🔄 Try different place categories
3. ⭐ Use the rating filter for quality places
4. 📍 Check the nearby radius (1.5 km)
5. 🔄 Refresh if results seem outdated

## Credits

Built with ❤️ for explorers and adventurers everywhere.

---

**Having issues?** Check the browser console (F12) for detailed error messages!
