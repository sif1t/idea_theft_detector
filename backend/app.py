from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from googlesearch import search
from bs4 import BeautifulSoup
import requests
from difflib import SequenceMatcher
import re
import os
from dotenv import load_dotenv
from openai import OpenAI
import random
import json
from datetime import datetime, timedelta

# Load environment variables
load_dotenv()

app = FastAPI()

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# CORS allow
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request body schema
class IdeaRequest(BaseModel):
    idea: str

# Request body for advanced search
class AdvancedSearchRequest(BaseModel):
    query: str
    platform: str

# Request body for AI suggestions
class AiSuggestionRequest(BaseModel):
    idea: str
    similarity: float

# Request body for heatmap data
class HeatmapRequest(BaseModel):
    idea: str

# Text similarity function
def calculate_similarity(text1, text2):
    return round(SequenceMatcher(None, text1.lower(), text2.lower()).ratio() * 100, 2)

# Clean HTML titles
def clean_text(text):
    return re.sub(r'\s+', ' ', text.strip())

# Get titles from Google Search
def get_google_titles(query):
    titles = []
    for url in search(query, num_results=8, lang="en"):
        try:
            page = requests.get(url, timeout=5)
            soup = BeautifulSoup(page.content, "html.parser")
            title = soup.title.string if soup.title else "No Title"
            titles.append(clean_text(title))
        except Exception:
            continue
    return titles

# Get YouTube titles using search
def get_youtube_titles(query):
    yt_titles = []
    try:
        search_url = f"https://www.youtube.com/results?search_query={query.replace(' ', '+')}"
        page = requests.get(search_url)
        soup = BeautifulSoup(page.text, "html.parser")
        for tag in soup.select("a#video-title")[:8]:
            title = tag.get("title")
            if title:
                yt_titles.append(clean_text(title))
    except Exception:
        pass
    return yt_titles

@app.post("/check_idea")
async def check_idea(req: IdeaRequest):
    idea = req.idea
    idea_query = idea.strip()

    # Collect titles from multiple sources
    google_titles = get_google_titles(idea_query)
    youtube_titles = get_youtube_titles(idea_query)

    all_titles = google_titles + youtube_titles
    similarities = [calculate_similarity(idea_query, t) for t in all_titles]

    max_similarity = max(similarities) if similarities else 0

    return {
        "similarity": max_similarity,
        "titles": all_titles
    }

@app.post("/advanced_search")
async def advanced_search(req: AdvancedSearchRequest):
    query = req.query.strip()
    platform = req.platform.lower()
    
    results = []
    
    try:
        if platform == "google":
            results = get_google_titles(query)[:5]
            
        elif platform == "youtube":
            results = get_youtube_titles(query)[:5]
            
        elif platform == "github":
            # Get top GitHub repositories
            search_url = f"https://github.com/search?q={query.replace(' ', '+')}&type=repositories"
            page = requests.get(search_url, headers={"User-Agent": "Mozilla/5.0"})
            soup = BeautifulSoup(page.content, "html.parser")
            for repo in soup.select(".repo-list-item")[:5]:
                repo_name = repo.select_one(".f4 a")
                repo_desc = repo.select_one(".mb-1")
                if repo_name:
                    name = repo_name.get_text(strip=True)
                    desc = repo_desc.get_text(strip=True) if repo_desc else "No description"
                    results.append(f"{name} - {desc}")
            
        elif platform == "reddit":
            # Get top Reddit posts
            search_url = f"https://www.reddit.com/search/?q={query.replace(' ', '+')}"
            page = requests.get(search_url, headers={"User-Agent": "Mozilla/5.0"})
            soup = BeautifulSoup(page.content, "html.parser")
            for post in soup.select("._2FKpII1jz0h6xCAw1kQAvS")[:5]:  # Reddit post container
                title_tag = post.select_one("h3")
                if title_tag:
                    results.append(title_tag.get_text(strip=True))
    
    except Exception as e:
        print(f"Error in advanced search: {e}")
        results = ["কোনো ফলাফল পাওয়া যায়নি"]
    
    return {
        "results": results,
        "platform": platform
    }

@app.post("/ai_suggestions")
async def get_ai_suggestions(req: AiSuggestionRequest):
    idea = req.idea
    similarity = req.similarity
    
    # Context for the AI based on similarity score
    if similarity > 70:
        context = "This idea has high similarity with existing concepts. Need major differentiation suggestions."
    elif similarity > 40:
        context = "This idea has moderate similarity with existing concepts. Need improvement suggestions."
    else:
        context = "This idea appears to be fairly unique. Need refinement and expansion suggestions."
    
    try:
        # Call OpenAI API
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": 
                    "You are an expert idea consultant who helps entrepreneurs improve and refine their ideas. " +
                    "Provide 3 specific suggestion categories with title, description, and 3 concrete improvements for each. " +
                    "Format your response as JSON with the structure: " +
                    "[{\"id\": 1, \"title\": \"Suggestion Title\", \"description\": \"Detailed description\", \"improvements\": [\"improvement 1\", \"improvement 2\", \"improvement 3\"]}, ...]"
                },
                {"role": "user", "content": f"Here's my idea: {idea}\n\nContext: {context}"}
            ],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        
        # Extract and return the suggestions
        suggestions = response.choices[0].message.content
        return {"suggestions": suggestions}
        
    except Exception as e:
        print(f"Error generating AI suggestions: {e}")
        
        # Fallback to predefined suggestions based on similarity
        if similarity > 70:
            # High similarity - suggest major changes
            suggestions = [
                {
                    "id": 1,
                    "title": "ভিন্ন লক্ষ্যদর্শক সমাধান",
                    "description": f"আপনার আইডিয়াটি অন্য একটি বিদ্যমান ধারণার সাথে মিল রয়েছে। আপনি একটি নির্দিষ্ট ক্ষেত্রে ফোকাস করে বা ভিন্ন গ্রাহক সেগমেন্টের জন্য এটি কাস্টমাইজ করতে পারেন।",
                    "improvements": [
                        "একটি নির্দিষ্ট উদ্যোগ বা শিল্পের জন্য আপনার ধারণাটি অনুকূল করুন",
                        "আপনার আইডিয়ার একটি অনন্য প্রযুক্তিগত দিক খুঁজুন",
                        "আপনার পণ্য বা সেবার মূল্য প্রস্তাবনা পরিবর্তন করুন"
                    ]
                },
                # ... other predefined suggestions
            ]
        elif similarity > 40:
            # Medium similarity suggestions
            suggestions = [
                {
                    "id": 1,
                    "title": "আপনার প্রস্তাব শক্তিশালী করুন",
                    "description": f"আপনার আইডিয়াটি আংশিকভাবে অন্য ধারণার সাথে মিলে যায়। আপনি এটিকে অনন্য বৈশিষ্ট্য এবং উপকারিতা যোগ করে আরও শক্তিশালী করতে পারেন।",
                    "improvements": [
                        "আপনার প্রযুক্তিগত সুবিধা বা উদ্ভাবন হাইলাইট করুন",
                        "গ্রাহকদের জন্য আপনার মূল্য প্রস্তাবের উন্নতি করুন",
                        "আপনার বাজার অবস্থানকে আরও সুস্পষ্ট করুন"
                    ]
                },
                # ... other predefined suggestions
            ]
        else:
            # Low similarity suggestions
            suggestions = [
                {
                    "id": 1,
                    "title": "সম্প্রসারণ এবং পরিমার্জন",
                    "description": f"আপনার আইডিয়াটি অনন্য বলে মনে হচ্ছে! এটিকে আরও শক্তিশালী করতে, আপনি কয়েকটি দিক বিস্তার করতে পারেন।",
                    "improvements": [
                        "আপনার টার্গেট গ্রাহক এবং বাজার সম্পর্কে আরও বিশদ বিশ্লেষণ করুন",
                        "আপনার আইডিয়া বাস্তবায়নের জন্য একটি পরিকল্পনা তৈরি করুন",
                        "সম্ভাব্য অংশীদার এবং বিনিয়োগকারীদের সনাক্ত করুন"
                    ]
                },
                # ... other predefined suggestions
            ]
        
        return {"suggestions": {"suggestions": suggestions}}
    
@app.post("/idea_heatmap")
async def get_idea_heatmap(req: HeatmapRequest):
    idea = req.idea.strip()
    
    # Generate simulated global data for similar ideas
    # In a real application, this would connect to a database or analytics service
    
    # Generate a list of countries with their coordinates and simulated idea activity
    countries = [
        {"name": "United States", "code": "US", "lat": 37.0902, "lng": -95.7129, "locale": "en-US"},
        {"name": "United Kingdom", "code": "GB", "lat": 55.3781, "lng": -3.4360, "locale": "en-GB"},
        {"name": "Canada", "code": "CA", "lat": 56.1304, "lng": -106.3468, "locale": "en-CA"},
        {"name": "Australia", "code": "AU", "lat": -25.2744, "lng": 133.7751, "locale": "en-AU"},
        {"name": "Germany", "code": "DE", "lat": 51.1657, "lng": 10.4515, "locale": "de-DE"},
        {"name": "France", "code": "FR", "lat": 46.2276, "lng": 2.2137, "locale": "fr-FR"},
        {"name": "India", "code": "IN", "lat": 20.5937, "lng": 78.9629, "locale": "hi-IN"},
        {"name": "Japan", "code": "JP", "lat": 36.2048, "lng": 138.2529, "locale": "ja-JP"},
        {"name": "Brazil", "code": "BR", "lat": -14.2350, "lng": -51.9253, "locale": "pt-BR"},
        {"name": "China", "code": "CN", "lat": 35.8617, "lng": 104.1954, "locale": "zh-CN"},
        {"name": "South Korea", "code": "KR", "lat": 35.9078, "lng": 127.7669, "locale": "ko-KR"},
        {"name": "Netherlands", "code": "NL", "lat": 52.1326, "lng": 5.2913, "locale": "nl-NL"},
        {"name": "Bangladesh", "code": "BD", "lat": 23.6850, "lng": 90.3563, "locale": "bn-BD"},
        {"name": "Israel", "code": "IL", "lat": 31.0461, "lng": 34.8516, "locale": "he-IL"},
        {"name": "Sweden", "code": "SE", "lat": 60.1282, "lng": 18.6435, "locale": "sv-SE"},
        {"name": "Singapore", "code": "SG", "lat": 1.3521, "lng": 103.8198, "locale": "en-SG"}
    ]

    # Seed random with the idea string to get consistent results for the same idea
    random.seed(hash(idea))
    
    # Generate simulated data
    heatmap_data = []
    for country in countries:
        # Weighted randomness based on idea content
        weight = 0.1  # base weight
        
        # Add weight for technology-related ideas in tech hubs
        if any(word in idea.lower() for word in ["tech", "software", "app", "ai", "web", "data", "digital"]):
            if country["code"] in ["US", "GB", "CA", "DE", "IN", "CN", "KR", "SG"]:
                weight += 0.4
                
        # Add weight for education-related ideas
        if any(word in idea.lower() for word in ["education", "learning", "school", "teaching", "student"]):
            if country["code"] in ["US", "GB", "CA", "AU", "IN", "BD"]:
                weight += 0.3
        
        # Add weight for healthcare-related ideas
        if any(word in idea.lower() for word in ["health", "medical", "healthcare", "doctor", "hospital"]):
            if country["code"] in ["US", "GB", "DE", "FR", "IN", "JP"]:
                weight += 0.3
                
        # Generate a random value with the weighted probability
        if random.random() < weight:
            # Generate search volume (0-100)
            search_volume = int(random.triangular(5, 100, 30 * weight))
            
            # Generate recent trend (percentage change in the last week)
            trend = round(random.triangular(-15, 30, 5), 1)
            
            # Add small random variation to coordinates to spread points
            lat_variation = random.uniform(-3, 3)
            lng_variation = random.uniform(-3, 3)
            
            # Generate timestamps for recent searches (last 7 days)
            current_time = datetime.now()
            recent_searches = []
            for _ in range(min(5, max(1, search_volume // 20))):
                days_ago = random.randint(0, 7)
                hours_ago = random.randint(0, 23)
                minutes_ago = random.randint(0, 59)
                search_time = current_time - timedelta(days=days_ago, hours=hours_ago, minutes=minutes_ago)
                recent_searches.append(search_time.isoformat())
            
            # Add to heatmap data
            heatmap_data.append({
                "country": country["name"],
                "countryCode": country["code"],
                "latitude": country["lat"] + lat_variation,
                "longitude": country["lng"] + lng_variation,
                "intensity": search_volume,
                "trend": trend,
                "locale": country["locale"],
                "recentSearches": recent_searches
            })
    
    # Sort by intensity
    heatmap_data.sort(key=lambda x: x["intensity"], reverse=True)
    
    # Generate summary statistics
    total_countries = len(heatmap_data)
    total_searches = sum(item["intensity"] for item in heatmap_data)
    top_country = heatmap_data[0]["country"] if heatmap_data else "None"
    avg_trend = round(sum(item["trend"] for item in heatmap_data) / len(heatmap_data), 1) if heatmap_data else 0
    
    return {
        "heatmapData": heatmap_data,
        "stats": {
            "totalCountries": total_countries,
            "totalSearches": total_searches,
            "topCountry": top_country,
            "averageTrend": avg_trend,
            "timestamp": datetime.now().isoformat()
        }
    }
