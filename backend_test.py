import requests
import sys
import base64
import json
from datetime import datetime

class SmartPestGuideAPITester:
    def __init__(self, base_url="https://crop-shield-4.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test_name": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASSED" if success else "❌ FAILED"
        print(f"{status} - {name}")
        if details:
            print(f"   Details: {details}")

    def create_test_image_base64(self):
        """Create a simple test image in base64 format"""
        # This is a minimal 1x1 PNG image in base64
        return "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAI9jU77zgAAAABJRU5ErkJggg=="

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Response: {data}"
            self.log_test("Root API Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Root API Endpoint", False, f"Error: {str(e)}")
            return False

    def test_predict_endpoint(self):
        """Test the /predict endpoint"""
        try:
            test_image = self.create_test_image_base64()
            payload = {"image_base64": test_image}
            
            response = requests.post(
                f"{self.api_url}/predict",
                json=payload,
                headers={'Content-Type': 'application/json'},
                timeout=30
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ['disease', 'confidence', 'severity', 'description']
                has_all_fields = all(field in data for field in required_fields)
                if has_all_fields:
                    details += f", Disease: {data.get('disease')}, Confidence: {data.get('confidence')}"
                else:
                    success = False
                    details += f", Missing fields in response: {data}"
            else:
                try:
                    error_data = response.json()
                    details += f", Error: {error_data}"
                except:
                    details += f", Raw response: {response.text[:200]}"
            
            self.log_test("Predict Disease Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Predict Disease Endpoint", False, f"Error: {str(e)}")
            return False

    def test_weather_endpoint(self):
        """Test the /weather endpoint"""
        try:
            payload = {"location": "California, USA"}
            
            response = requests.post(
                f"{self.api_url}/weather",
                json=payload,
                headers={'Content-Type': 'application/json'},
                timeout=15
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ['temperature', 'humidity', 'condition', 'pressure', 'wind_speed']
                has_all_fields = all(field in data for field in required_fields)
                if has_all_fields:
                    details += f", Temp: {data.get('temperature')}°C, Humidity: {data.get('humidity')}%"
                else:
                    success = False
                    details += f", Missing fields in response: {data}"
            else:
                try:
                    error_data = response.json()
                    details += f", Error: {error_data}"
                except:
                    details += f", Raw response: {response.text[:200]}"
            
            self.log_test("Weather Data Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Weather Data Endpoint", False, f"Error: {str(e)}")
            return False

    def test_diagnose_endpoint(self):
        """Test the main /diagnose endpoint"""
        try:
            test_image = self.create_test_image_base64()
            payload = {
                "image_base64": test_image,
                "location": "California, USA",
                "crop_type": "Tomato"
            }
            
            response = requests.post(
                f"{self.api_url}/diagnose",
                json=payload,
                headers={'Content-Type': 'application/json'},
                timeout=45  # Longer timeout for AI processing
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                required_fields = ['disease', 'confidence', 'severity', 'description', 'weather', 'pesticide_recommendations', 'safety_guidelines']
                has_all_fields = all(field in data for field in required_fields)
                
                if has_all_fields:
                    details += f", Disease: {data.get('disease')}, Confidence: {data.get('confidence')}"
                    details += f", Recommendations: {len(data.get('pesticide_recommendations', []))}"
                    details += f", Safety Guidelines: {len(data.get('safety_guidelines', []))}"
                else:
                    success = False
                    missing_fields = [field for field in required_fields if field not in data]
                    details += f", Missing fields: {missing_fields}"
            else:
                try:
                    error_data = response.json()
                    details += f", Error: {error_data}"
                except:
                    details += f", Raw response: {response.text[:200]}"
            
            self.log_test("Complete Diagnosis Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Complete Diagnosis Endpoint", False, f"Error: {str(e)}")
            return False

    def test_history_endpoint(self):
        """Test the /history endpoint"""
        try:
            response = requests.get(f"{self.api_url}/history", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                details += f", History entries: {len(data) if isinstance(data, list) else 'Not a list'}"
            else:
                try:
                    error_data = response.json()
                    details += f", Error: {error_data}"
                except:
                    details += f", Raw response: {response.text[:200]}"
            
            self.log_test("History Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("History Endpoint", False, f"Error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Smart Pest Guide API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Test all endpoints
        self.test_root_endpoint()
        self.test_predict_endpoint()
        self.test_weather_endpoint()
        self.test_diagnose_endpoint()
        self.test_history_endpoint()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        print(f"Success Rate: {success_rate:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
        else:
            print("⚠️  Some tests failed. Check the details above.")
        
        return self.tests_passed == self.tests_run

def main():
    tester = SmartPestGuideAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())