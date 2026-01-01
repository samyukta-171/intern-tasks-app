# Intern Tasks App

This project is developed as part of the Frontend Developer Intern assignment.

## Tech Stack
- Frontend: React, Tailwind CSS
- Backend: Node.js, Express
- Database: MySQL
- Authentication: JWT

## Features
- User registration and login
- JWT-based authentication
- Protected dashboard
- Task management (Create, Read, Update, Delete)
- Each user can manage only their own tasks

## How to Run the Project

### Backend
1. Open terminal
2. Go to backend folder
3. Run:

npm install  
node server.js  

Create a `.env` file with:

PORT=5000  
JWT_SECRET=your_secret  
DB_HOST=localhost  
DB_USER=root  
DB_PASSWORD=your_password  
DB_NAME=intern_tasks_db  

### Frontend
1. Open terminal
2. Go to frontend folder
3. Run:

npm install  
npm run dev  

## API Testing
- Postman collection is included
- Login API generates JWT token
- Token is used for task APIs

## Security
- Passwords are hashed using bcrypt
- JWT authentication middleware
- Secure protected routes

## Scalability
- Modular backend structure
- Environment-based configuration
- Can be extended with roles and pagination
