import os
import urllib.request
import json
from dotenv import load_dotenv

load_dotenv()
load_dotenv(".env.local")

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    print("GEMINI_API_KEY not found")
    exit(1)

url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
with urllib.request.urlopen(url) as res:
    data = json.loads(res.read())

for m in data.get("models", []):
    print(m["name"].replace("models/", ""))
