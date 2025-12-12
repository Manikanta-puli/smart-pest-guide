# OpenWeatherMap API Integration Guide

## Current Status
✅ Application is fully functional with **mock weather data**
✅ All other features working perfectly
⏳ Waiting for OpenWeatherMap API key for real-time weather data

## How to Add Your API Key

### Step 1: Get Your API Key
1. Visit: https://openweathermap.org/api
2. Click "Sign Up" and create a free account
3. Navigate to "API keys" section in your dashboard
4. Copy your API key (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

### Step 2: Add to Backend Environment
Once you have your API key, update the backend .env file:

```bash
# Edit /app/backend/.env
OPENWEATHER_API_KEY=your_actual_api_key_here
```

Replace `your_openweather_api_key_here` with your actual API key.

### Step 3: Restart Backend
After updating the .env file, restart the backend:

```bash
sudo supervisorctl restart backend
```

## What Changes After Adding Real API Key

### Before (Mock Data):
- Fixed weather values for all locations
- Temperature: 24°C
- Humidity: 70%
- Condition: Clear

### After (Real Data):
- Actual weather from the specified location
- Real-time temperature, humidity, pressure, wind speed
- Current weather conditions (Clear, Rainy, Cloudy, etc.)
- More accurate pesticide recommendations based on real conditions

## Testing Real Weather Data

After adding the API key:
1. Go to the Diagnosis page
2. Upload a plant image
3. Enter a real location (e.g., "London, UK" or "New York, USA")
4. Submit diagnosis
5. View real-time weather data on Results page

## API Rate Limits (Free Tier)
- 60 calls/minute
- 1,000,000 calls/month
- Perfect for this application!

## Support
If you encounter any issues after adding the API key, check:
- API key is correct (no extra spaces)
- Backend was restarted after updating .env
- Location format is correct (City, Country or City, State, Country)
