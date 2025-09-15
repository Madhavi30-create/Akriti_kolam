#!/usr/bin/env python3
"""
Backend Testing Suite for Akriti Kolam Analysis API
Tests all backend endpoints and functionality
"""

import requests
import json
import base64
import time
from datetime import datetime
import os
import sys

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('EXPO_PUBLIC_BACKEND_URL='):
                    base_url = line.split('=')[1].strip()
                    return f"{base_url}/api"
        return "https://kolam-creator.preview.emergentagent.com/api"
    except:
        return "https://kolam-creator.preview.emergentagent.com/api"

BASE_URL = get_backend_url()
print(f"Testing backend at: {BASE_URL}")

# Sample base64 image data for testing (small valid PNG image)
SAMPLE_IMAGE_BASE64 = """/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A"""

# Test results storage
test_results = {
    "health_check": {"status": "pending", "details": ""},
    "preloaded_kolams": {"status": "pending", "details": ""},
    "kolam_analysis": {"status": "pending", "details": ""},
    "image_processing": {"status": "pending", "details": ""},
    "database_integration": {"status": "pending", "details": ""},
    "ai_integration": {"status": "pending", "details": ""}
}

def log_test(test_name, status, details):
    """Log test results"""
    test_results[test_name]["status"] = status
    test_results[test_name]["details"] = details
    print(f"[{status.upper()}] {test_name}: {details}")

def test_health_endpoint():
    """Test /api/health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health", timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            if "status" in data and "services" in data:
                log_test("health_check", "pass", f"Health endpoint working. Status: {data['status']}, Services: {data['services']}")
                return True
            else:
                log_test("health_check", "fail", f"Health endpoint missing required fields. Response: {data}")
                return False
        else:
            log_test("health_check", "fail", f"Health endpoint returned status {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        log_test("health_check", "fail", f"Health endpoint error: {str(e)}")
        return False

def test_preloaded_kolams():
    """Test /api/kolam/preloaded endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/kolam/preloaded", timeout=15)
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list) and len(data) > 0:
                # Check if kolam objects have required fields
                first_kolam = data[0]
                required_fields = ["name", "description", "mathematical_principles", "cultural_significance"]
                missing_fields = [field for field in required_fields if field not in first_kolam]
                
                if not missing_fields:
                    log_test("preloaded_kolams", "pass", f"Preloaded kolams working. Found {len(data)} kolam designs")
                    return True
                else:
                    log_test("preloaded_kolams", "fail", f"Kolam objects missing fields: {missing_fields}")
                    return False
            else:
                log_test("preloaded_kolams", "fail", f"Expected list of kolams, got: {type(data)}")
                return False
        else:
            log_test("preloaded_kolams", "fail", f"Preloaded kolams returned status {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        log_test("preloaded_kolams", "fail", f"Preloaded kolams error: {str(e)}")
        return False

def test_kolam_analysis():
    """Test /api/kolam/analyze endpoint"""
    try:
        # Test with sample image
        payload = {
            "image_base64": SAMPLE_IMAGE_BASE64,
            "analysis_type": "comprehensive"
        }
        
        response = requests.post(f"{BASE_URL}/kolam/analyze", 
                               json=payload, 
                               headers={"Content-Type": "application/json"},
                               timeout=30)
        
        if response.status_code == 200:
            data = response.json()
            if "success" in data and "results" in data:
                results = data["results"]
                if "opencv_analysis" in results and "ai_analysis" in results:
                    log_test("kolam_analysis", "pass", f"Kolam analysis working. Analysis ID: {data.get('analysis_id', 'N/A')}")
                    return True
                else:
                    log_test("kolam_analysis", "fail", f"Analysis missing opencv_analysis or ai_analysis: {results.keys()}")
                    return False
            else:
                log_test("kolam_analysis", "fail", f"Analysis response missing required fields: {data}")
                return False
        else:
            log_test("kolam_analysis", "fail", f"Analysis returned status {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        log_test("kolam_analysis", "fail", f"Kolam analysis error: {str(e)}")
        return False

def test_image_processing():
    """Test image processing capabilities"""
    try:
        # Test with invalid base64
        payload = {
            "image_base64": "invalid_base64_data",
            "analysis_type": "comprehensive"
        }
        
        response = requests.post(f"{BASE_URL}/kolam/analyze", 
                               json=payload, 
                               headers={"Content-Type": "application/json"},
                               timeout=15)
        
        # Should handle invalid image gracefully
        if response.status_code in [400, 422, 500]:
            log_test("image_processing", "pass", "Image processing handles invalid input correctly")
            return True
        else:
            log_test("image_processing", "fail", f"Invalid image not handled properly. Status: {response.status_code}")
            return False
            
    except Exception as e:
        log_test("image_processing", "fail", f"Image processing test error: {str(e)}")
        return False

def test_database_integration():
    """Test MongoDB integration by checking if data persists"""
    try:
        # First, get preloaded kolams to ensure DB is working
        response = requests.get(f"{BASE_URL}/kolam/preloaded", timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            if len(data) > 0:
                log_test("database_integration", "pass", f"Database integration working. Stored {len(data)} preloaded kolams")
                return True
            else:
                log_test("database_integration", "fail", "Database appears empty or not storing data")
                return False
        else:
            log_test("database_integration", "fail", f"Database test failed with status {response.status_code}")
            return False
            
    except Exception as e:
        log_test("database_integration", "fail", f"Database integration error: {str(e)}")
        return False

def test_ai_integration():
    """Test AI integration by checking health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health", timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            services = data.get("services", {})
            ai_status = services.get("ai_integration", "inactive")
            
            if ai_status == "active":
                log_test("ai_integration", "pass", "AI integration (Emergent LLM) is active")
                return True
            else:
                log_test("ai_integration", "fail", f"AI integration status: {ai_status}")
                return False
        else:
            log_test("ai_integration", "fail", f"Could not check AI status. Health endpoint failed")
            return False
            
    except Exception as e:
        log_test("ai_integration", "fail", f"AI integration test error: {str(e)}")
        return False

def run_all_tests():
    """Run all backend tests"""
    print("=" * 60)
    print("AKRITI KOLAM ANALYSIS API - BACKEND TESTING")
    print("=" * 60)
    print(f"Testing backend at: {BASE_URL}")
    print(f"Test started at: {datetime.now()}")
    print("-" * 60)
    
    # Run tests in order
    tests = [
        ("Health Check", test_health_endpoint),
        ("Database Integration", test_database_integration),
        ("AI Integration", test_ai_integration),
        ("Preloaded Kolams", test_preloaded_kolams),
        ("Image Processing", test_image_processing),
        ("Kolam Analysis", test_kolam_analysis)
    ]
    
    passed = 0
    failed = 0
    
    for test_name, test_func in tests:
        print(f"\nRunning: {test_name}")
        try:
            if test_func():
                passed += 1
            else:
                failed += 1
        except Exception as e:
            print(f"[ERROR] {test_name} crashed: {str(e)}")
            failed += 1
        
        time.sleep(1)  # Brief pause between tests
    
    # Print summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    for test_name, result in test_results.items():
        status_symbol = "✅" if result["status"] == "pass" else "❌"
        print(f"{status_symbol} {test_name}: {result['status'].upper()}")
        if result["details"]:
            print(f"   Details: {result['details']}")
    
    print(f"\nTotal Tests: {passed + failed}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    print(f"Success Rate: {(passed/(passed+failed)*100):.1f}%" if (passed+failed) > 0 else "0%")
    
    return passed, failed, test_results

if __name__ == "__main__":
    passed, failed, results = run_all_tests()
    
    # Exit with appropriate code
    sys.exit(0 if failed == 0 else 1)