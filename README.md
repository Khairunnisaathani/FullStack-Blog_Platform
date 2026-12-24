BlogSpace – Full Stack Blog Platform

A full-stack blogging application where users can create, read, update, and delete blog posts. BlogSpace provides a simple and user-friendly platform to share ideas, stories, and knowledge.

---

1. Project Overview

BlogSpace is a full-stack web application developed using React.js, Node.js, Express.js, and MongoDB.

The application allows users to register, log in, create blog posts, upload images, search articles, filter blogs by category, and manage their content.

It provides authentication, role-based access control, image storage, and a responsive user interface.

---

2. Features

- User Registration and Login
- JWT-based Authentication
- Create New Blog Posts
- View Blog Posts
- Edit Existing Blog Posts
- Delete Blog Posts
- Image Upload using Cloudinary
- Search Blog Posts
- Filter Blogs by Category
- Pagination
- Role-Based Access Control
- Protected API Routes
- Responsive User Interface

---

3. Technologies Used

Frontend

- React.js
- HTML5
- CSS3
- JavaScript
- Vite

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Multer
- Cloudinary

Testing

- Vitest
- API Testing

Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman

---

4. Project Folder Structure

FullStack-Blog_Platform/
│
├── public/
│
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
│   ├── architecture.png
│   ├── homepage.png
│   ├── login.png
│   ├── signup.png
│   ├── create-blog.png
│   └── blog-details.png
│
├── package.json
├── README.md
└── .gitignore

Note: This is the intended structure. Actual component and folder names may differ in your repository.

---

5. Installation and Setup

Follow these steps to run the project locally.

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

Step 2: Open the Project

cd FullStack-Blog_Platform

Step 3: Install Frontend Dependencies

npm install

Step 4: Install Backend Dependencies

cd backend
npm install

Step 5: Configure Environment Variables


Step 5: Configure Environment Variables

Create a ".env" file inside the "backend" folder to configure the application.

Add the following environment variables:

PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

Environment Variable Description

Variable| Description
PORT| Specifies the port number used by the backend server.
MONGODB_URI| MongoDB Atlas connection string used to connect the database.
JWT_SECRET| Secret key used to generate and verify JWT authentication tokens.
CLOUDINARY_CLOUD_NAME| Cloudinary account cloud name.
CLOUDINARY_API_KEY| Cloudinary API key used for image uploads.
CLOUDINARY_API_SECRET| Cloudinary API secret used for secure image uploads.

Where to Get the Credentials

- MongoDB URI: MongoDB Atlas → Database → Connect → Drivers.
- JWT Secret: Generate your own strong, private secret key.
- Cloudinary credentials: Cloudinary Dashboard → API Environment Details.

Configuration Instructions

1. Create a ".env" file inside the backend folder.
2. Add the environment variable names.
3. Replace example values with your actual credentials.
4. Save the file.
5. Restart the backend server.

Security Instructions:

- Never upload ".env" to GitHub.
- Add ".env" to ".gitignore".
- Never expose passwords, API keys, or secret keys.
- Configure the same environment variables securely in your deployment platform.


Step 6: Start the Backend Server

Inside the backend folder, run:

npm run dev

Backend server:

http://localhost:5001

Step 7: Start the Frontend

Open another terminal in the main project folder.

Run:

npm run dev

Open the local URL displayed by Vite, usually:

http://localhost:5173

---

6. API Documentation

The backend provides REST APIs for authentication, blog management, and image uploads.

Base URL

http://localhost:5001

Authentication APIs

Method| Endpoint| Description
POST| /api/auth/signup| Register a new user
POST| /api/auth/login| Login an existing user

Blog Management APIs

Method| Endpoint| Description
GET| /api/posts| Retrieve all blog posts
POST| /api/posts| Create a new blog post
PUT| /api/posts/:id| Update an existing blog post
DELETE| /api/posts/:id| Delete a blog post

Image Upload API

Method| Endpoint| Description
POST| /api/upload| Upload an image using Cloudinary

API Request Details

POST – Register User

Endpoint:

/api/auth/signup

Purpose: Creates a new user account.

POST – Login User

Endpoint:

/api/auth/login

Purpose: Authenticates a registered user.

GET – Retrieve Blogs

Endpoint:

/api/posts

Purpose: Retrieves blog posts.

POST – Create Blog

Endpoint:

/api/posts

Purpose: Creates a new blog post.

PUT – Update Blog

Endpoint:

/api/posts/:id

Purpose: Updates an existing blog post.

DELETE – Delete Blog

Endpoint:

/api/posts/:id

Purpose: Deletes a blog post.

Note: Verify the HTTP methods, route paths, request bodies, and authentication requirements against your actual backend route files before publishing.

---

7. Database Management

MongoDB is used as the database for storing application information.

The database manages:

- User information
- Blog titles
- Blog descriptions
- Blog content
- Categories
- Author information
- Image URLs
- Post dates

Cloudinary

Cloudinary is used to upload and store blog images.

It helps manage image storage and provides image URLs that can be used in blog posts.

---

8. System Architecture

The following diagram represents the overall architecture of the BlogSpace application.

!["BlogSpace Architecture"](screenshots/architecture.png)

Application Workflow

1. The user interacts with the React frontend.
2. The frontend sends requests to the backend REST APIs.
3. Node.js and Express.js process the requests.
4. MongoDB stores and retrieves application data.
5. Cloudinary stores uploaded images.
6. The backend sends responses to the frontend.

---

9. Project Screenshots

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

10. Testing

Vitest is used for backend testing.

Testing helps verify API functionality and identify errors.

Run Tests

Inside the backend folder:

npm test

Generate Coverage Report

npm run coverage

The coverage report helps evaluate how much of the application code is covered by tests.

---

11. Security Features

The application includes the following security features:

- JWT-based authentication.
- Protected API routes.
- Role-based access control.
- Environment variables for sensitive credentials.
- Input validation.
- User authentication and authorization.

---

12. Deployment

The application is designed for full-stack deployment.

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary

Deployment URLs:

Frontend: YOUR_FRONTEND_DEPLOYMENT_URL

Backend: YOUR_BACKEND_DEPLOYMENT_URL

---

13. Future Improvements

The following features can be added in future versions:

- Comments and replies.
- Like and bookmark functionality.
- User profile management.
- Improved admin dashboard.
- Email notifications.
- Additional blog customization features.

---

14. What I Learned

Through this project, I learned how to develop a full-stack web application using React.js, Node.js, Express.js, and MongoDB. I gained practical experience in creating REST APIs, implementing JWT authentication, managing blog posts, uploading images using Cloudinary, and implementing search, category filtering, and pagination. I also learned about role-based access control, backend API testing using Vitest, application security, GitHub version control, and full-stack deployment. This project improved my problem-solving skills and gave me practical experience in developing and managing a complete web application.

---

15. Author

Khairunnisa Athani

- GitHub: https://github.com/Khairunnisaathani
- LinkedIn: https://www.linkedin.com/in/khairunnisa-athani-963186444/

---

Project Information

Project Name: BlogSpace

Project Type: Full Stack Web Application

Project Status: Development Completed

Documentation: Week 8 – SDM Technology Internship

---
