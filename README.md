# Prisma Express PostgreSQL Blog App

A full-featured RESTful API for a blogging platform built with **Express.js**, **Prisma ORM**, and **PostgreSQL**. This application provides user authentication and complete CRUD operations for managing blog posts.

## 🚀 Features

- **User Authentication**: User registration, login, and logout functionality
- **JWT Token-based Authorization**: Secure token generation and verification
- **Blog Management**: Create, read, update, and delete blog posts
- **Password Security**: Passwords hashed using bcrypt
- **Database ORM**: Prisma for seamless database operations
- **PostgreSQL Database**: Reliable and scalable relational database
- **Request Logging**: Morgan middleware for HTTP request logging
- **Cookie Handling**: Secure token storage in HTTP-only cookies
- **Input Validation**: Middleware for request validation

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager
- **PostgreSQL** database (local or cloud-hosted)
- A `.env` file with required environment variables

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SidharthSinghShrinet/Prisma-Express-PostgreSQL-Blog-App.git
   cd Prisma-Express-PostgreSQL-Blog-App
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory with the following variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/blog_db"
   PORT=3000
   JWT_SECRET_KEY="your-secret-key-here"
   ```

4. **Initialize the Prisma database**:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start the server**:
   - **Development** (with auto-reload):
     ```bash
     npm run dev
     ```
   - **Production**:
     ```bash
     npm start
     ```

The server will run on `http://localhost:3000` by default.

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/v1
```

### User Routes (`/users`)

#### 1. Register User
- **Endpoint**: `POST /users/register`
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**: User object (without password)

#### 2. Login User
- **Endpoint**: `POST /users/login`
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**: JWT token in HTTP-only cookie

#### 3. Logout User
- **Endpoint**: `GET /users/logout`
- **Response**: Success message and clears authentication cookie

### Blog Routes (`/blogs`) - ⚠️ Requires Authentication

#### 1. Create a Blog
- **Endpoint**: `POST /blogs/create`
- **Authentication**: Required (JWT Token)
- **Request Body**:
  ```json
  {
    "title": "My First Blog Post",
    "description": "This is a detailed blog post about..."
  }
  ```
- **Response**: Created blog object with ID and userId

#### 2. Get All Blogs
- **Endpoint**: `GET /blogs/all-blogs`
- **Authentication**: Required (JWT Token)
- **Response**: Array of all blogs in the system

#### 3. Get Blog by ID
- **Endpoint**: `GET /blogs/:id`
- **Authentication**: Required (JWT Token)
- **Response**: Single blog object

#### 4. Update Blog by ID
- **Endpoint**: `PATCH /blogs/:id`
- **Authentication**: Required (JWT Token)
- **Authorization**: User must be the blog author
- **Request Body**:
  ```json
  {
    "title": "Updated Title",
    "description": "Updated description..."
  }
  ```
- **Response**: Updated blog object

#### 5. Delete Blog by ID
- **Endpoint**: `DELETE /blogs/:id`
- **Authentication**: Required (JWT Token)
- **Authorization**: User must be the blog author
- **Response**: Success message

#### 6. Create Multiple Blogs
- **Endpoint**: `POST /blogs/create-blogs`
- **Authentication**: Required (JWT Token)
- **Request Body**:
  ```json
  {
    "blogs": [
      {
        "title": "Blog 1",
        "description": "Description 1"
      },
      {
        "title": "Blog 2",
        "description": "Description 2"
      }
    ]
  }
  ```
- **Response**: Array of created blog objects

## 📁 Project Structure

```
.
├── app.js                      # Main Express application
├── package.json                # Dependencies and scripts
├── .env                        # Environment variables (not in repo)
├── .gitignore                  # Git ignore patterns
│
├── controllers/
│   ├── user.controller.js      # User authentication logic
│   └── blog.controller.js      # Blog CRUD operations
│
├── routes/
│   ├── user.routes.js          # User endpoints
│   └── blog.routes.js          # Blog endpoints
│
├── middleware/
│   └── auth.middleware.js      # JWT authentication middleware
│
├── lib/
│   └── prisma.js              # Prisma client configuration
│
├── utils/
│   └── jwt.utils.js           # JWT token generation utility
│
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   └── migrations/            # Database migrations (auto-generated)
│
├── generated/
│   └── prisma/               # Prisma client types (auto-generated)
│
└── node_modules/             # Project dependencies
```

## 🗄️ Database Schema

### User Model
```prisma
model User {
  id       Int     @id @default(autoincrement())
  name     String  @db.VarChar(255)
  email    String  @unique @db.VarChar(255)
  password String  @db.VarChar(255)
  blogs    Blog[]
}
```

### Blog Model
```prisma
model Blog {
  id          Int     @id @default(autoincrement())
  title       String
  description String
  userId      Int
  author      User    @relation(fields: [userId], references: [id])
}
```

## 🔐 Security Features

- **Password Hashing**: Bcrypt with salt rounds (12) for secure password storage
- **JWT Authentication**: Token-based authentication with 24-day expiration
- **HTTP-only Cookies**: Tokens stored in secure HTTP-only cookies to prevent XSS attacks
- **Protected Routes**: Blog routes protected with authentication middleware
- **Authorization**: Users can only update/delete their own blogs

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^5.2.1 | Web framework |
| @prisma/client | ^7.6.0 | Database ORM |
| @prisma/adapter-pg | ^7.6.0 | PostgreSQL adapter for Prisma |
| pg | ^8.20.0 | PostgreSQL driver |
| jsonwebtoken | ^9.0.3 | JWT token generation and verification |
| bcrypt | ^6.0.0 | Password hashing |
| dotenv | ^17.3.1 | Environment variable management |
| morgan | ^1.10.1 | HTTP request logger |
| cookie-parser | ^1.4.7 | Cookie parsing middleware |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| prisma | ^7.6.0 | Prisma CLI for migrations and schema management |

## 🚀 Getting Started - Quick Example

1. **Register a user**:
   ```bash
   curl -X POST http://localhost:3000/api/v1/users/register \
     -H "Content-Type: application/json" \
     -d '{"name": "John Doe", "email": "john@example.com", "password": "password123"}'
   ```

2. **Login**:
   ```bash
   curl -X POST http://localhost:3000/api/v1/users/login \
     -H "Content-Type: application/json" \
     -d '{"email": "john@example.com", "password": "password123"}'
   ```
   *(Token is set in HTTP-only cookie automatically)*

3. **Create a blog** (token in cookie is sent automatically):
   ```bash
   curl -X POST http://localhost:3000/api/v1/blogs/create \
     -H "Content-Type: application/json" \
     -b "token=<your-jwt-token>" \
     -d '{"title": "My First Post", "description": "Great content here"}'
   ```

## 🧪 Testing

To test the API, you can use tools like:
- **Postman**: Import the API endpoints and test them
- **cURL**: Use command-line HTTP requests
- **Thunder Client**: VS Code extension for API testing
- **Insomnia**: API client for testing

## 🔄 Database Migrations

To create a new migration after schema changes:
```bash
npx prisma migrate dev --name <migration-name>
```

To reset the database (caution: deletes all data):
```bash
npx prisma migrate reset
```

To view Prisma Studio (interactive database viewer):
```bash
npx prisma studio
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License - see the package.json for details.

## 👨‍💻 Author

**Sidharth Singh Shrinet**

GitHub: [SidharthSinghShrinet](https://github.com/SidharthSinghShrinet)

## 📞 Support

For issues, feature requests, or questions, please open an issue on the GitHub repository.

---

**Happy Blogging! 📝**