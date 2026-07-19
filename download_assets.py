import urllib.request
import re

url = 'https://www.youtube.com/channel/UCPNxlY1ts7j9VOOzKFel13Q'

req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        html = response.read().decode('utf-8')
        
        # Extract avatar
        avatar_match = re.search(r'<meta property="og:image" content="([^"]+)">', html)
        if avatar_match:
            avatar_url = avatar_match.group(1)
            print(f"Found avatar: {avatar_url}")
            urllib.request.urlretrieve(avatar_url, 'public/logo.jpg')
        else:
            print("Avatar not found")
            
        # Extract banner
        # YouTube banners are typically in a JSON object in the HTML
        banner_match = re.search(r'\"banner\":\{\"thumbnails\":\[.*?\"url\":\"([^\"]+w2120[^\"]*)\"', html)
        if not banner_match:
            banner_match = re.search(r'\"banner\":\{\"thumbnails\":\[.*?\"url\":\"([^\"]+w1060[^\"]*)\"', html)
        if not banner_match:
            banner_match = re.search(r'\"banner\":\{\"thumbnails\":\[.*?\"url\":\"([^\"]+)\"', html)
            
        if banner_match:
            banner_url = banner_match.group(1)
            print(f"Found banner: {banner_url}")
            urllib.request.urlretrieve(banner_url, 'public/banner.jpg')
        else:
            print("Banner not found")
except Exception as e:
    print(f"Error: {e}")
