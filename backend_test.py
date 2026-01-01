import requests
import sys
import json
from datetime import datetime

class SkillSyncAPITester:
    def __init__(self, base_url="https://skilltocareer.preview.emergentagent.com"):
        self.base_url = base_url
        self.tokens = {}  # Store tokens for different user types
        self.users = {}   # Store user data
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None, user_type=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if user_type and user_type in self.tokens:
            test_headers['Authorization'] = f'Bearer {self.tokens[user_type]}'
        elif headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_user_registration(self):
        """Test user registration for all 3 roles"""
        print("\n=== Testing User Registration ===")
        
        # Test student registration
        student_data = {
            "email": f"student_{datetime.now().strftime('%H%M%S')}@test.com",
            "password": "TestPass123!",
            "name": "Test Student",
            "role": "student"
        }
        success, response = self.run_test(
            "Student Registration",
            "POST",
            "auth/register",
            200,
            data=student_data
        )
        if success and 'token' in response:
            self.tokens['student'] = response['token']
            self.users['student'] = response['user']
            print(f"   Student token stored: {self.tokens['student'][:20]}...")

        # Test company registration
        company_data = {
            "email": f"company_{datetime.now().strftime('%H%M%S')}@test.com",
            "password": "TestPass123!",
            "name": "Test Company",
            "role": "company",
            "organization": "Test Corp"
        }
        success, response = self.run_test(
            "Company Registration",
            "POST",
            "auth/register",
            200,
            data=company_data
        )
        if success and 'token' in response:
            self.tokens['company'] = response['token']
            self.users['company'] = response['user']

        # Test college registration
        college_data = {
            "email": f"college_{datetime.now().strftime('%H%M%S')}@test.com",
            "password": "TestPass123!",
            "name": "Test College",
            "role": "college",
            "organization": "Test University"
        }
        success, response = self.run_test(
            "College Registration",
            "POST",
            "auth/register",
            200,
            data=college_data
        )
        if success and 'token' in response:
            self.tokens['college'] = response['token']
            self.users['college'] = response['user']

        return len(self.tokens) >= 3

    def test_user_login(self):
        """Test login functionality"""
        print("\n=== Testing User Login ===")
        
        if 'student' not in self.users:
            print("❌ No student user to test login")
            return False

        # Extract email from stored user data
        student_email = self.users['student']['email']
        login_data = {
            "email": student_email,
            "password": "TestPass123!"
        }
        
        success, response = self.run_test(
            "Student Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        return success and 'token' in response

    def test_skills_and_tasks(self):
        """Test skills and tasks endpoints"""
        print("\n=== Testing Skills and Tasks ===")
        
        # Test get skills
        success1, skills_response = self.run_test(
            "Get Skills",
            "GET",
            "skills",
            200
        )
        
        # Test get tasks
        success2, tasks_response = self.run_test(
            "Get Tasks",
            "GET",
            "tasks",
            200
        )
        
        if success1 and success2:
            print(f"   Found {len(skills_response)} skills and {len(tasks_response)} tasks")
            self.skills = skills_response
            self.tasks = tasks_response
            return True
        return False

    def test_student_endpoints(self):
        """Test student-specific endpoints"""
        print("\n=== Testing Student Endpoints ===")
        
        if 'student' not in self.tokens:
            print("❌ No student token available")
            return False

        # Test get student profile
        success1, profile = self.run_test(
            "Get Student Profile",
            "GET",
            "students/profile",
            200,
            user_type='student'
        )

        # Test task submission
        if hasattr(self, 'tasks') and self.tasks:
            task_id = self.tasks[0]['id']
            submission_data = {
                "task_id": task_id,
                "answer": "This is a test answer for the task submission."
            }
            success2, submission_result = self.run_test(
                "Submit Task",
                "POST",
                "students/tasks/submit",
                200,
                data=submission_data,
                user_type='student'
            )
        else:
            success2 = False
            print("❌ No tasks available for submission test")

        # Test get student applications
        success3, applications = self.run_test(
            "Get Student Applications",
            "GET",
            "students/applications",
            200,
            user_type='student'
        )

        return success1 and success2 and success3

    def test_company_endpoints(self):
        """Test company-specific endpoints"""
        print("\n=== Testing Company Endpoints ===")
        
        if 'company' not in self.tokens:
            print("❌ No company token available")
            return False

        # Test create role
        role_data = {
            "title": "Senior Software Engineer",
            "description": "Looking for experienced software engineers",
            "required_skills": {}
        }
        
        # Add skills if available
        if hasattr(self, 'skills') and self.skills:
            role_data["required_skills"][self.skills[0]['id']] = 8
            if len(self.skills) > 1:
                role_data["required_skills"][self.skills[1]['id']] = 6

        success1, role_result = self.run_test(
            "Create Role",
            "POST",
            "companies/roles",
            200,
            data=role_data,
            user_type='company'
        )

        # Test get company roles
        success2, roles = self.run_test(
            "Get Company Roles",
            "GET",
            "companies/roles",
            200,
            user_type='company'
        )

        # Test get candidates for role
        if success1 and 'id' in role_result:
            role_id = role_result['id']
            success3, candidates = self.run_test(
                "Get Candidates for Role",
                "GET",
                f"companies/candidates/{role_id}",
                200,
                user_type='company'
            )
        else:
            success3 = False

        return success1 and success2 and success3

    def test_college_endpoints(self):
        """Test college-specific endpoints"""
        print("\n=== Testing College Endpoints ===")
        
        if 'college' not in self.tokens:
            print("❌ No college token available")
            return False

        # Test get college stats
        success1, stats = self.run_test(
            "Get College Stats",
            "GET",
            "colleges/stats",
            200,
            user_type='college'
        )

        # Test get department stats
        success2, dept_stats = self.run_test(
            "Get Department Stats",
            "GET",
            "colleges/department-stats",
            200,
            user_type='college'
        )

        if success1:
            print(f"   College stats: {stats}")
        if success2:
            print(f"   Department stats: {len(dept_stats)} departments")

        return success1 and success2

    def test_protected_routes(self):
        """Test protected routes without authentication"""
        print("\n=== Testing Protected Routes (No Auth) ===")
        
        # Test accessing student profile without token
        success1, _ = self.run_test(
            "Student Profile (No Auth)",
            "GET",
            "students/profile",
            401
        )

        # Test accessing company roles without token
        success2, _ = self.run_test(
            "Company Roles (No Auth)",
            "GET",
            "companies/roles",
            401
        )

        # Test accessing college stats without token
        success3, _ = self.run_test(
            "College Stats (No Auth)",
            "GET",
            "colleges/stats",
            401
        )

        return success1 and success2 and success3

def main():
    print("🚀 Starting SkillSync API Testing...")
    tester = SkillSyncAPITester()

    # Run all tests
    registration_success = tester.test_user_registration()
    login_success = tester.test_user_login()
    skills_tasks_success = tester.test_skills_and_tasks()
    student_success = tester.test_student_endpoints()
    company_success = tester.test_company_endpoints()
    college_success = tester.test_college_endpoints()
    protected_success = tester.test_protected_routes()

    # Print final results
    print(f"\n📊 Final Results:")
    print(f"   Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"   Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.failed_tests:
        print(f"\n❌ Failed Tests:")
        for failure in tester.failed_tests:
            print(f"   - {failure}")

    # Determine overall success
    all_success = all([
        registration_success,
        login_success, 
        skills_tasks_success,
        student_success,
        company_success,
        college_success,
        protected_success
    ])

    if all_success and tester.tests_passed == tester.tests_run:
        print("\n🎉 All tests passed! Backend is working correctly.")
        return 0
    else:
        print(f"\n⚠️  Some tests failed. Backend needs attention.")
        return 1

if __name__ == "__main__":
    sys.exit(main())