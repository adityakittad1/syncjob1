import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def seed_database():
    print("Seeding database with demo data...")
    
    await db.skills.delete_many({})
    await db.tasks.delete_many({})
    
    skills = [
        {
            "id": str(uuid.uuid4()),
            "name": "Python Programming",
            "category": "Technical",
            "description": "Backend development with Python"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "React.js",
            "category": "Technical",
            "description": "Frontend development with React"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Data Structures",
            "category": "Technical",
            "description": "Core DSA knowledge"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "SQL & Databases",
            "category": "Technical",
            "description": "Database design and queries"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Communication",
            "category": "Soft Skills",
            "description": "Effective communication skills"
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Problem Solving",
            "category": "Analytical",
            "description": "Critical thinking and problem solving"
        }
    ]
    
    await db.skills.insert_many(skills)
    print(f"Inserted {len(skills)} skills")
    
    tasks = [
        {
            "id": str(uuid.uuid4()),
            "title": "Build a REST API",
            "description": "Create a REST API with authentication",
            "skill_id": skills[0]["id"],
            "difficulty": 3,
            "case_study": "You need to build a REST API for a task management system. The API should support user authentication, creating tasks, updating tasks, and deleting tasks. Implement JWT-based authentication and proper error handling.",
            "evaluation_criteria": "Code quality, API design, authentication implementation"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "React Component Design",
            "description": "Create reusable React components",
            "skill_id": skills[1]["id"],
            "difficulty": 2,
            "case_study": "Design and implement a reusable Card component in React that accepts props for title, description, image, and actions. The component should be responsive and follow modern design principles.",
            "evaluation_criteria": "Component reusability, props handling, styling"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Binary Search Implementation",
            "description": "Implement binary search algorithm",
            "skill_id": skills[2]["id"],
            "difficulty": 2,
            "case_study": "You are given a sorted array of integers. Implement a binary search algorithm to find a target value. If found, return the index; otherwise, return -1. Optimize for time complexity.",
            "evaluation_criteria": "Algorithm correctness, time complexity, edge cases"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Database Schema Design",
            "description": "Design a normalized database schema",
            "skill_id": skills[3]["id"],
            "difficulty": 3,
            "case_study": "Design a database schema for an e-commerce platform with products, users, orders, and reviews. Ensure proper normalization and define relationships between tables.",
            "evaluation_criteria": "Schema design, normalization, relationships"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Technical Presentation",
            "description": "Present a technical concept clearly",
            "skill_id": skills[4]["id"],
            "difficulty": 2,
            "case_study": "Explain the concept of REST APIs to a non-technical audience in 200-300 words. Use simple language and real-world examples.",
            "evaluation_criteria": "Clarity, simplicity, examples"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Algorithm Optimization",
            "description": "Optimize a given algorithm",
            "skill_id": skills[5]["id"],
            "difficulty": 4,
            "case_study": "You have a function that finds duplicate elements in an array using nested loops (O(n²)). Optimize this to O(n) time complexity using appropriate data structures.",
            "evaluation_criteria": "Optimization approach, time complexity improvement"
        }
    ]
    
    await db.tasks.insert_many(tasks)
    print(f"Inserted {len(tasks)} tasks")
    
    print("Database seeding completed!")

if __name__ == "__main__":
    asyncio.run(seed_database())
    client.close()
