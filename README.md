# Idea Theft Detector - README

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```
cd backend
```

2. Install required dependencies:
```
pip install -r requirements.txt
```

3. Set up your OpenAI API key:
   - Rename the `.env.example` file to `.env`
   - Add your OpenAI API key to the `.env` file:
   ```
   OPENAI_API_KEY="your_openai_api_key_here"
   ```
   - You can get your API key from [OpenAI's platform](https://platform.openai.com/api-keys)

4. Start the backend server:
```
uvicorn app:app --reload
```

### Frontend Setup

1. Navigate to the frontend directory:
```
cd frontend
```

2. Install required dependencies:
```
npm install
```

3. Start the development server:
```
npm run dev
```

## Features

- **Idea Similarity Check**: Determine if your idea already exists
- **Dark Mode**: Toggle between light and dark themes
- **History**: Save and view past ideas in a ChatGPT-style sidebar
- **Advanced Search**: Search for your idea on Google, YouTube, GitHub, and Reddit
- **AI Suggestions**: Get AI-powered suggestions to improve your idea
- **Live Global Idea Heatmap**: Visualize global interest in similar ideas

## AI Suggestions Feature

The AI Suggestions feature uses OpenAI's API to generate personalized suggestions for improving your idea based on its similarity score. If you don't have an OpenAI API key, the system will fall back to predefined suggestions.

## Advanced Search Feature

The Advanced Search feature provides previews from multiple platforms including:
- Google search results
- YouTube videos
- GitHub repositories
- Reddit discussions

## Live Global Idea Heatmap Feature

The Live Global Idea Heatmap feature provides a visual representation of global interest in ideas similar to yours:

- **Interactive World Map**: See where your idea is generating interest globally
- **Country-by-Country Breakdown**: View detailed statistics for each country
- **Trend Analysis**: See if interest is increasing or decreasing in different regions
- **Recent Activity Timeline**: View recent searches related to your idea

### Setup Google Maps API Key

To use the Live Global Idea Heatmap feature:

1. Get a Google Maps API key from the [Google Cloud Console](https://console.cloud.google.com/)
2. Enable the "Maps JavaScript API" and "Visualization API" for your key
3. Replace `YOUR_GOOGLE_MAPS_API_KEY` in `frontend/src/components/GlobalIdeaHeatmap.js` with your actual API key

## Technologies Used

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: FastAPI, Python
- **AI**: OpenAI API
- **Web Scraping**: BeautifulSoup4, requests
