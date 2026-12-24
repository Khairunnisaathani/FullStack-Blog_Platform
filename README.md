BlogSpace – Full Stack Blog Platform

1. Project Overview

BlogSpace is a full-stack blogging application developed using React, Node.js, Express.js and MongoDB.

It allows users to register, log in, create blog posts, edit and delete their posts, search articles and explore blogs by category.

The application also includes authentication, role-based access control and image uploading using Cloudinary.

2. Features

- User Registration and Login
- JWT Authentication
- Role-Based Access Control
- Create, Read, Update and Delete Blogs
- Search Blog Posts
- Category Filtering
- Pagination
- Image Upload using Cloudinary
- Admin and User Roles
- Responsive User Interface
- API Testing

3. Technologies Used

Frontend

- React.js
- JavaScript
- HTML
- CSS
- Vite

Backend

- Node.js
- Express.js
- REST API

Database

- MongoDB
- MongoDB Atlas

Other Tools

- Cloudinary
- JWT
- Vitest
- Git and GitHub
- Vercel
- Render

4. Project Folder Structure

FullStack/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   └── App.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── homepage.png
│   ├── login.png
│   ├── signup.png
│   ├── create-blog.png
│   ├── blog-details.png
│   ├── admin-dashboard.png
│   └── architecture.png
│
├── package.json
└── README.md

5. Installation and Setup

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

Step 2: Open the Project

cd YOUR_REPOSITORY_NAME

Step 3: Install Frontend Dependencies

npm install

Step 4: Install Backend Dependencies

cd backend
npm install

Step 5: Configure Environment Variables

Create a ".env" file inside the backend folder.

Add the following variables:

PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

Replace the placeholder values with your actual credentials.

Important: Never upload your actual ".env" file or secret credentials to GitHub.

Step 6: Start the Backend Server

Open the backend terminal:

cd backend
npm run dev

Backend URL:

http://localhost:5001

Step 7: Start the Frontend

Open another terminal in the project root:

npm run dev

Frontend URL:

http://localhost:5173

The application is now ready to use.

6. API Documentation

Base URL:

http://localhost:5001

All APIs use JSON unless otherwise specified.

A. Authentication APIs

1. User Registration

- Method: POST
- Endpoint: "/api/auth/signup"
- Description: Registers a new user.

Request Body:

{
  "name": "Khairunnisa",
  "email": "user@example.com",
  "password": "your_password"
}

2. User Login

- Method: POST
- Endpoint: "/api/auth/login"
- Description: Authenticates a registered user.

Request Body:

{
  "email": "user@example.com",
  "password": "your_password"
}

The authentication API provides the login response and authentication token according to the backend implementation.

B. Blog APIs

3. Get All Blog Posts

- Method: GET
- Endpoint: "/api/posts"
- Description: Retrieves blog posts.

4. Create a Blog Post

- Method: POST
- Endpoint: "/api/posts"
- Description: Creates a new blog post.

Request Body:

{
  "title": "My First Blog",
  "category": "Technology",
  "author": "Khairunnisa",
  "description": "Introduction to my blog",
  "content": "This is my blog content",
  "image": "image_url"
}

Requires authentication.

5. Update a Blog Post

- Method: PUT
- Endpoint: "/api/posts/:id"
- Description: Updates an existing blog post.

Requires authentication and appropriate permissions.

6. Delete a Blog Post

- Method: DELETE
- Endpoint: "/api/posts/:id"
- Description: Deletes a blog post.

Requires authentication and appropriate permissions.

C. Image Upload API

7. Upload an Image

- Method: POST
- Endpoint: "/api/upload"
- Description: Uploads an image using Cloudinary.

Request Type:

multipart/form-data

The image is uploaded to Cloudinary, and its URL is returned for use in blog posts.

D. Search, Category Filtering and Pagination

The blog listing API supports the application's search, category filtering and pagination functionality.

- Search: Find blog posts using keywords.
- Category Filtering: Display posts belonging to a selected category.
- Pagination: Display blog posts across multiple pages.

These features are implemented through the blog listing API.

7. Authentication and Security

BlogSpace uses JWT authentication to protect user operations.

Security features include:

- Password-based user authentication.
- JWT token verification.
- Protected API routes.
- Role-based access control.
- Admin and User permissions.
- Environment variables for sensitive credentials.

8.Project Screenshots

Homepage

!["BlogSpace Homepage"](screenshots/userhomepage.png)

 Admin Login Page

!["Login Page"](screenshots/adminpage.png)

User Page

!["Signup Page"](screenshots/userpage.png)

image Upload Page

!["Create Blog Page"](screenshots/imageupload.png)

 Backend Page

!["Blog Details Page"](screenshots/backend.png)

---
9. System Architecture

The application follows a full-stack architecture.

        USER
          |
          v
   REACT FRONTEND
          |
          v
    EXPRESS REST API
          |
     +----+-----+
     |          |
     v          v
  MONGODB    CLOUDINARY
  DATABASE   IMAGE STORAGE
     |
     v
  BLOG DATA

Architecture Diagram:

!["Architecture"](screenshots/architecture.png)

10. Testing

Backend API testing is performed using Vitest.

To execute the tests:

cd backend
npm test

To generate the coverage report:

npm run coverage

Testing helps verify API functionality and identify errors.

11. Deployment

The application uses:

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary

Environment variables are configured in the deployment platform.

12. Project Demo Video

[Add your Google Drive Demo Video Link Here]

13. What I Learned

Through this project, I learned how to develop a complete full-stack web application using React, Node.js, Express.js and MongoDB. I gained practical experience in developing REST APIs, implementing JWT authentication, managing user roles, performing CRUD operations, integrating Cloudinary for image uploads, implementing search and pagination, testing backend APIs using Vitest, and deploying applications using Vercel and Render.

This project improved my problem-solving skills and helped me understand how frontend, backend and database systems work together in a real-world application.

14. Conclusion

BlogSpace demonstrates the development of a full-stack blogging platform with authentication, blog management, image uploading, search, filtering and pagination.

The project helped me gain practical experience in full-stack development and understand the complete software development process.
