Blog Management System with Role-Based Access Control

📌 Project Overview

The Blog Management System is a full-stack web application that allows users to read and explore blog articles. It includes role-based access control (RBAC), which provides different permissions for Admin and User accounts.

Admins can create, edit, and delete blog articles, while regular users can browse and read published articles.

🚀 Features

- User Registration and Login
- Secure Authentication using JWT
- Role-Based Access Control (Admin and User)
- Admin Dashboard
- Create, Edit, and Delete Articles (Admin only)
- View and Read Blog Articles
- Search Articles
- Category-Based Filtering
- Pagination
- Image Upload using Cloudinary
- Protected Frontend and Backend Routes
- MongoDB Database Integration
- Responsive User Interface

🛠️ Technologies Used

Frontend

- React.js
- JavaScript
- HTML
- CSS
- React Router DOM

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cloudinary
- Multer

👥 User Roles

Admin

- Access the Admin Dashboard.
- Create new articles.
- Edit existing articles.
- Delete articles.
- Upload article images.
- Manage blog content.

User

- Register and log in.
- View blog articles.
- Search articles.
- Filter articles by category.
- Read full articles.

📂 Project Structure

Blog-Management-System/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── seedPosts.js
│   └── package.json
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── package.json
└── README.md

⚙️ Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Install Frontend Dependencies

npm install

3. Install Backend Dependencies

cd backend
npm install

4. Configure Environment Variables

Create a ".env" file inside the backend folder:


5. Start the Backend

From the backend folder:

npm run dev

6. Start the Frontend

Open another terminal in the project root:

npm run dev

Open the local URL displayed by Vite in your browser.

🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Admin routes are protected.
- Regular users cannot access admin-only operations.
- Backend authorization checks prevent unauthorized article management.
- New registrations receive the default User role.

📸 Project Screenshots

1. User Home Page

!["User Home Page"](screenshots/userhomepage.png)

2. Admin Login Page

!["Admin Login Page"](screenshots/adminpage.png)

3. Backend

!["Backend"](screenshots/backend.png)

4. User Homepage

!["User Homepage"](screenshots/userpage.png)



🎯 Learning Outcomes

- Developed a full-stack application using React and Node.js.
- Implemented user authentication and authorization.
- Learned role-based access control.
- Integrated MongoDB with Mongoose.
- Implemented CRUD operations.
- Integrated Cloudinary for image uploads.
- Protected frontend and backend routes.
- Improved understanding of REST APIs and application security.

👩‍💻 Author

Khairunnisa Ladkhan Athani

B.E. Computer Science and Engineering
