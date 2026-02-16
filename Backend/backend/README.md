# Scalable REST API with JWT Authentication & Role-Based Access Control

A production-ready backend API built with Node.js/Express, MongoDB, and JWT authentication. Features role-based access control, comprehensive error handling, input validation, and API documentation.

## 🚀 Features

### Authentication & Security
- ✅ User registration & login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ JWT token verification and validation
- ✅ Role-based access control (RBAC) - User and Admin roles
- ✅ Protected routes with middleware
- ✅ Password change functionality

### API Features
- ✅ RESTful API design with proper HTTP status codes
- ✅ Comprehensive input validation and sanitization
- ✅ Detailed error handling with custom error classes
- ✅ API versioning (v1)
- ✅ CRUD operations for Tasks entity
- ✅ Task filtering, sorting, and statistics

### Database & Models
- ✅ MongoDB integration with Mongoose ODM
- ✅ User model with secure password handling
- ✅ Task model with complete fields
- ✅ Data validation at model level

### Developer Experience
- ✅ Swagger/OpenAPI documentation
- ✅ Environment configuration with .env
- ✅ Modular project structure
- ✅ Comprehensive comments and documentation

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas connection string)
- npm or yarn package manager

## 🔧 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-api
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000
```

### 4. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

### 5. Run the server
```bash
# Development mode with hot reload
npm run dev

# Production mode
npm start
```

Server will start at `http://localhost:5000`

## 📚 API Documentation

### Swagger UI
Access interactive API documentation at: `http://localhost:5000/api/docs`

### Health Check
```bash
curl http://localhost:5000/api/health
```

## 🔐 Authentication Endpoints

### Register User
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login User
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
```bash
GET /api/v1/auth/me
Authorization: Bearer <token>
```

### Update Profile
```bash
PUT /api/v1/auth/update-profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "email": "newemail@example.com"
}
```

### Change Password
```bash
PUT /api/v1/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

## 📝 Task Management Endpoints

### Get All Tasks
```bash
GET /api/v1/tasks
Authorization: Bearer <token>

# Query parameters (optional)
?status=pending&priority=high&sortBy=-createdAt
```

### Get Task by ID
```bash
GET /api/v1/tasks/:id
Authorization: Bearer <token>
```

### Create Task
```bash
POST /api/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the backend API",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "tags": ["important", "urgent"]
}
```

### Update Task
```bash
PUT /api/v1/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in-progress",
  "priority": "medium"
}
```

### Delete Task
```bash
DELETE /api/v1/tasks/:id
Authorization: Bearer <token>
```

### Get Task Statistics
```bash
GET /api/v1/tasks/stats/summary
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTasks": 10,
    "pending": 5,
    "inProgress": 3,
    "completed": 2
  }
}
```

## 🔑 API Authentication

All protected endpoints require a JWT token in the Authorization header:

```bash
Authorization: Bearer <your_jwt_token>
```

The token is obtained from `/auth/register` or `/auth/login` endpoints.

## 📊 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Auth endpoints logic
│   └── taskController.js    # Task CRUD logic
├── middleware/
│   ├── auth.js              # Authentication & authorization
│   └── errorHandler.js      # Global error handling
├── models/
│   ├── User.js              # User schema & model
│   └── Task.js              # Task schema & model
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── taskRoutes.js        # Task endpoints
├── utils/
│   ├── jwt.js               # JWT utilities
│   ├── validators.js        # Input validation
│   └── errorHandler.js      # Custom error classes
├── server.js                # Express app entry point
├── swagger-config.js        # Swagger/OpenAPI setup
├── package.json             # Dependencies
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
└── README.md               # This file
```

## 🛡️ Security Features

### Password Security
- Passwords are hashed using bcryptjs with configurable salt rounds
- Passwords are never returned in API responses
- Password strength validation (minimum 6 characters)

### JWT Security
- Token expiration configurable via JWT_EXPIRE
- Tokens verified on every protected request
- Inactive users cannot access protected routes

### Input Validation
- Email validation with regex
- Name length validation
- Task title and description validation
- Status and priority enum validation
- Express-validator for request body validation

### Authorization
- Role-based access control (RBAC)
- Users can only access their own tasks
- Admins can access all tasks
- Unauthorized access returns 403 HTTP status

## 🚀 Scalability Features

### Current Implementation
1. **Modular Architecture**: Separated concerns with controllers, models, routes, and middleware
2. **Database Indexing**: MongoDB indexes on frequently queried fields
3. **Error Handling**: Comprehensive error handling with custom error classes
4. **Logging**: Console logging for development
5. **Environment Configuration**: Easy configuration management with .env

### Scalability Notes for Future

#### 1. Caching Layer (Redis)
```javascript
// Add Redis caching for frequently accessed data
const redis = require('redis');
const cacheMiddleware = (req, res, next) => {
  // Check cache before database query
};
```

#### 2. Database Optimization
```javascript
// Add database connection pooling
// Implement read replicas for read-heavy operations
// Add indexes on frequently queried fields
db.users.createIndex({ email: 1 });
db.tasks.createIndex({ user: 1, status: 1 });
```

#### 3. Logging & Monitoring
```javascript
// Implement structured logging (Winston, Morgan)
// Add APM tools (New Relic, Datadog)
// Add health check endpoints
```

#### 4. Containerization (Docker)
```dockerfile
# Deploy using Docker containers
# Orchestrate with Kubernetes for load balancing
# Use Docker Compose for local development
```

#### 5. API Gateway
```javascript
// Route requests through API Gateway
// Implement rate limiting
// Add request/response transformation
// Centralize authentication
```

#### 6. Microservices Architecture (Future)
```
Current: Monolithic API
├── Users Service (Auth)
└── Tasks Service (CRUD)

Future: Microservices
├── Auth Service
├── Task Service
├── Notification Service
├── Analytics Service
└── API Gateway
```

## 🧪 Testing the API

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Create Task:**
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "This is a test task",
    "priority": "high"
  }'
```

### Using Postman

1. Import the API documentation from `http://localhost:5000/api/docs`
2. Create a new request
3. Set method and URL
4. Add Authorization header with JWT token
5. Send request

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Tasks Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  status: String (enum: ['pending', 'in-progress', 'completed']),
  priority: String (enum: ['low', 'medium', 'high']),
  dueDate: Date,
  user: ObjectId (ref: User),
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## 🐛 Error Handling

The API uses consistent error response format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### HTTP Status Codes
- **200**: OK - Request successful
- **201**: Created - Resource created successfully
- **400**: Bad Request - Invalid input
- **401**: Unauthorized - Missing or invalid token
- **403**: Forbidden - Not authorized to access resource
- **404**: Not Found - Resource not found
- **500**: Internal Server Error - Server error

## 🔄 API Versioning

The API uses URL-based versioning: `/api/v1/`

This allows for:
- Backward compatibility
- Gradual migration to new versions
- Support for multiple versions simultaneously

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT token generation and verification
- **bcryptjs**: Password hashing
- **cors**: Cross-origin resource sharing
- **express-validator**: Request validation
- **swagger-jsdoc**: Swagger documentation
- **swagger-ui-express**: Swagger UI
- **dotenv**: Environment variable management

## 🚀 Deployment

### Docker Deployment
```bash
# Build image
docker build -t scalable-api .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://db:27017/api \
  scalable-api
```

### Environment Deployment
See deployment guide in `/docs/DEPLOYMENT.md`

## 📝 License

This project is licensed under the ISC License.

## 👥 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/feature-name`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push to branch (`git push origin feature/feature-name`)
5. Open Pull Request

## 📧 Support

For issues and questions, please create an issue in the repository.

## 🎯 Assignment Completion Checklist

- ✅ User registration & login APIs with password hashing and JWT
- ✅ Role-based access control (user vs admin)
- ✅ CRUD APIs for Tasks entity
- ✅ API versioning (/api/v1/)
- ✅ Error handling with custom error classes
- ✅ Input validation and sanitization
- ✅ Swagger/OpenAPI documentation
- ✅ MongoDB schema with Mongoose models
- ✅ Modular project structure for scalability
- ✅ Security best practices (password hashing, JWT, input validation)
- ✅ Comprehensive README with setup and API usage

---

**Made with ❤️ for the Backend Developer Internship Program**
