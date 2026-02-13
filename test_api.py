import requests
import json

# Test endpoints
base_url = "http://localhost:8001"

print("🧪 Testing Temple Prediction API...")

# Test health
try:
    response = requests.get(f"{base_url}/health")
    print("✅ Health Check:", response.json())
except Exception as e:
    print("❌ Health check failed:", e)

# Test temples
try:
    response = requests.get(f"{base_url}/temples")
    print("✅ Temples:", response.json())
except Exception as e:
    print("❌ Temples endpoint failed:", e)

# Test prediction
try:
    prediction_data = {
        "temple_name": "Somnath Temple",
        "date": "2025-01-14"
    }
    response = requests.post(f"{base_url}/predict", json=prediction_data)
    print("✅ Prediction Result:", json.dumps(response.json(), indent=2))
except Exception as e:
    print("❌ Prediction failed:", e)