# Google Places API Setup

To enable place search functionality, you need to set up Google Places API:

## 1. Get Google Places API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Places API** (New)
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy the API key

## 2. Configure API Key

1. Add your API key to `.env`:
   ```
   GOOGLE_PLACES_API_KEY=your_actual_api_key_here
   ```

2. **Important**: Restrict your API key for security:
   - In Google Cloud Console, click on your API key
   - Under "API restrictions", select "Restrict key"
   - Choose "Places API (New)"
   - Under "Application restrictions", add your domain

## 3. Test the Integration

1. Restart your development server
2. Go to My Cities → Add City → Log a Spot
3. Start typing a place name (e.g., "Starbucks")
4. You should see autocomplete suggestions with place details

## API Usage & Costs

- Google Places API has a free tier with generous limits
- Text Search requests: $32 per 1000 requests (first 1000/month free)
- For development/testing, the free tier should be sufficient

## Troubleshooting

- **"Places API not configured"**: API key not set in .env
- **"Places API request failed"**: Check API key restrictions
- **No results**: Try broader search terms or check if Places API is enabled

## Security Notes

- Never commit your API key to version control
- Always restrict API keys in production
- Monitor usage in Google Cloud Console