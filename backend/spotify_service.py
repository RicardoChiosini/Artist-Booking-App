import base64
import requests
from datetime import datetime, timedelta
import time
import random

class SpotifyService:
    def __init__(self, client_id, client_secret):
        self.client_id = client_id
        self.client_secret = client_secret
        self.token_url = "https://accounts.spotify.com/api/token"
        self.api_url = "https://api.spotify.com/v1/"
        self.access_token = None
        self.token_expiry = None
        self._token_retries = 0
        self.max_retries = 3
    
    def _get_token(self):
        """Get Spotify access token with retry logic"""
        if self.access_token and self.token_expiry and datetime.now() < self.token_expiry:
            return self.access_token
        
        auth_string = f"{self.client_id}:{self.client_secret}"
        auth_bytes = auth_string.encode('utf-8')
        auth_base64 = base64.b64encode(auth_bytes).decode('utf-8')
        
        headers = {
            'Authorization': f'Basic {auth_base64}',
            'Content-Type': 'application/x-www-form-urlencoded'
        }
        data = {'grant_type': 'client_credentials'}
        
        for attempt in range(self.max_retries):
            try:
                response = requests.post(self.token_url, headers=headers, data=data, timeout=10)
                response.raise_for_status()
                token_data = response.json()
                
                self.access_token = token_data['access_token']
                expires_in = token_data['expires_in']
                self.token_expiry = datetime.now() + timedelta(seconds=expires_in - 300)
                self._token_retries = 0
                
                print(f"Spotify token obtained successfully, expires in {expires_in} seconds")
                return self.access_token
            except requests.exceptions.RequestException as e:
                print(f"Spotify token attempt {attempt + 1} failed: {e}")
                if attempt < self.max_retries - 1:
                    time.sleep(2 ** attempt)  # Exponential backoff
                else:
                    raise Exception(f"Failed to get Spotify token after {self.max_retries} attempts: {e}")
    
    def get_access_token(self):
        """Public method to get access token"""
        return self._get_token()
    
    def search_artists(self, query, limit=20, offset=0):
        """Search artists on Spotify with improved error handling"""
        try:
            token = self.get_access_token()
            if not token:
                return {'error': 'Unable to authenticate with Spotify', 'artists': []}
            
            headers = {
                'Authorization': f'Bearer {token}',
                'Accept': 'application/json'
            }
            params = {
                'q': query,
                'type': 'artist',
                'limit': min(limit, 50),  # Spotify max is 50
                'offset': offset,
                'market': 'BR'
            }
            
            print(f"Searching Spotify for: {query}, limit: {limit}, offset: {offset}")
            
            response = requests.get(
                f"{self.api_url}search",
                headers=headers,
                params=params,
                timeout=15
            )
            response.raise_for_status()
            data = response.json()
            
            artists = []
            for item in data.get('artists', {}).get('items', []):
                try:
                    artist = {
                        'id': item['id'],
                        'name': item['name'],
                        'genres': item.get('genres', [])[:3],
                        'popularity': item.get('popularity', 0),
                        'image': item['images'][0]['url'] if item.get('images') and len(item['images']) > 0 else None,
                        'spotify_url': item['external_urls']['spotify'],
                        'followers': item['followers']['total'] if 'followers' in item else 0,
                        'uri': item.get('uri', '')
                    }
                    artists.append(artist)
                except (KeyError, IndexError) as e:
                    print(f"Error processing artist {item.get('name', 'Unknown')}: {e}")
                    continue
            
            print(f"Found {len(artists)} artists for query: {query}")
            
            return {
                'artists': artists,
                'total': data.get('artists', {}).get('total', 0),
                'limit': data.get('artists', {}).get('limit', limit),
                'offset': data.get('artists', {}).get('offset', offset)
            }
        except requests.exceptions.RequestException as e:
            print(f"Spotify search request error for query '{query}': {e}")
            return {'error': f'Network error: {str(e)}', 'artists': []}
        except Exception as e:
            print(f"Spotify search error for query '{query}': {e}")
            return {'error': str(e), 'artists': []}
    
    def get_trending_artists(self, limit=10):
        """Get trending artists based on popularity and followers"""
        try:
            # Search for popular artists in Brazil
            popular_genres = ['pop', 'rock', 'sertanejo', 'funk', 'samba', 'mpb']
            genre = random.choice(popular_genres)
            
            result = self.search_artists(genre, limit=30, offset=0)
            
            if 'error' in result:
                return {'error': result['error'], 'artists': []}
            
            artists = result.get('artists', [])
            
            # Sort by popularity and followers
            trending = sorted(
                artists,
                key=lambda x: (x.get('popularity', 0) * 0.7 + min(x.get('followers', 0) / 1000000, 100) * 0.3),
                reverse=True
            )
            
            return {
                'artists': trending[:limit]
            }
        except Exception as e:
            print(f"Error getting trending artists: {e}")
            # Fallback to a default search
            return self.search_artists("popular", limit=limit)
    
    def get_artist_details(self, artist_id):
        """Get detailed artist information"""
        try:
            token = self.get_access_token()
            if not token:
                return {'error': 'Unable to authenticate with Spotify'}
            
            headers = {
                'Authorization': f'Bearer {token}',
                'Accept': 'application/json'
            }
            
            print(f"Fetching details for artist ID: {artist_id}")
            
            response = requests.get(
                f"{self.api_url}artists/{artist_id}",
                headers=headers,
                timeout=10
            )
            response.raise_for_status()
            data = response.json()
            
            artist = {
                'id': data['id'],
                'name': data['name'],
                'genres': data.get('genres', []),
                'popularity': data.get('popularity', 0),
                'images': data.get('images', []),
                'spotify_url': data['external_urls']['spotify'],
                'followers': data['followers']['total'] if 'followers' in data else 0,
                'uri': data.get('uri', '')
            }
            
            return {
                'success': True,
                'artist': artist
            }
        except requests.exceptions.RequestException as e:
            print(f"Error fetching artist details for {artist_id}: {e}")
            return {'error': f'Network error: {str(e)}'}
        except Exception as e:
            print(f"Error fetching artist details for {artist_id}: {e}")
            return {'error': str(e)}