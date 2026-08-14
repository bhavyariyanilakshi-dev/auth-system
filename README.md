# Auth System

A secure authentication system built using Node.js, Express, PostgreSQL, JWT, and bcrypt.

## Features

- User Registration
- User Login
- Password Hashing with bcrypt
- JWT Authentication
- Protected Routes
- User Profile Endpoint
- PostgreSQL Database Integration
- Input Validation
- Duplicate Email Handling
- Error Handling for Invalid Credentials and Tokens

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- JSON Web Token (JWT)
- dotenv
- nodemon

## Project Structure

```text
auth-system/
├── src/
│   ├── controllers/
│   │   └── authController.js
│   ├── db/
│   │   └── index.js
│   ├── middleware/
│   │   └── verifyToken.js
│   ├── models/
│   │   └── user.js
│   ├── routes/
│   │   └── auth.js
│   └── index.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## API Endpoints

### Register User

```http
POST /register
```

Request Body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "message": "User created successfully",
  "token": "JWT_TOKEN",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### Login User

```http
POST /login
```

Request Body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "message": "Login successful",
  "token": "JWT_TOKEN"
}
```

### Get Profile

```http
GET /profile
```

Headers:

```text
Authorization: Bearer JWT_TOKEN
```

Response:

```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "created_at": "2026-08-14T05:38:33.027Z"
  }
}
```

## Database Schema

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Installation

```bash
git clone <repository-url>
cd auth-system
npm install
```

Create a `.env` file:

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
PORT=3000
```

Run the server:

```bash
npm run dev
```

## Testing

Test the endpoints using:

- Thunder Client
- Postman
- Insomnia

## Learning Outcomes

Through this project I learned:

- Authentication workflow
- Password hashing using bcrypt
- JWT token generation and verification
- Route protection with middleware
- PostgreSQL integration with Node.js
- REST API development
- Git and GitHub workflow

## Author

Bhavya Nilakshi