# 📝 To-Do List Web Application

A modern and responsive Task Management (To-Do List) web application that helps users organize their daily tasks efficiently. The application provides user authentication, task management, search functionality, dark mode, and Firebase Firestore integration for storing tasks.

🚀 **Live Demo:** https://vinutha-reddy.github.io/to-do-list/

💻 **Source Code:** https://github.com/Vinutha-Reddy/to-do-list

---

## 📖 Overview

The To-Do List Web Application is designed to help users manage their personal tasks in a simple and user-friendly interface.

Users can:

- Register and login
- Add new tasks
- Edit existing tasks
- Delete tasks
- Search tasks
- Organize tasks by category and priority
- Track task completion status
- Switch between Light and Dark mode

The project demonstrates frontend web development concepts along with Firebase cloud database integration.

---

## 🏗️ System Architecture

The application follows a client-side layered architecture that separates the user interface, application logic, and cloud database. This design ensures a clean structure, improves maintainability, and enables efficient task management through Firebase Firestore integration.

### Architecture Diagram

![Architecture Diagram](screenshots/architecture.png)

### Architecture Flow

1. Users interact with the application through a responsive web interface built using HTML, CSS, and JavaScript.
2. The Presentation Layer provides pages for login, registration, dashboard, task management, search functionality, and dark mode.
3. JavaScript processes user actions, performs task-related operations, and updates the user interface dynamically.
4. The Application Layer handles core functionalities such as creating, updating, deleting, searching, and managing task status.
5. Firebase SDK establishes communication between the client application and the Firebase Firestore database.
6. Cloud Firestore stores and retrieves task information, including task title, description, category, and status.
7. The updated task data is returned from Firestore, and the user interface is refreshed automatically to reflect the latest changes.

---

## 📷 Application Screenshots

> Add screenshots inside a folder named **screenshots** and update the image paths.

### Landing Page

![Landing Page](screenshots/landing-page.png)

### Register Page

![Register Page](screenshots/register.png)

### Login Page

![Login Page](screenshots/login.png)

### Forgot Password Page

![Forgot Password Page](screenshots/forgot-password.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Add Task

![Add Task](screenshots/add-task.png)

### Edit Task

![Edit Task](screenshots/edit-task.png)

### Search Task

![Search Task](screenshots/search-task.png)

---

## ✨ Features

- User Registration
- User Login
- Password Recovery Page
- Dashboard for Task Management
- Add New Tasks
- Edit Existing Tasks
- Delete Tasks
- Search Tasks
- Task Categories
- Task Priorities
- Due Date Management
- Task Status Tracking
- Responsive UI
- Dark Mode Support
- Firebase Firestore Integration

---

## 💻 Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)

### Backend Services

- Firebase Firestore

### Authentication

- Local Storage Based Authentication

### Development Tools

- Visual Studio Code
- Firebase
- Git
- GitHub

---

## 🔒 Firebase Configuration

This project uses **Firebase Firestore** for cloud-based task storage.

For security and portability, the Firebase credentials in `firebase.js` should be replaced with your own Firebase project configuration before running the application.

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

You can create a Firebase project from the Firebase Console and copy the configuration values into the `firebase.js` file.


## 📂 Project Structure

```
to-do list/
│
├── index.html
├── login.html
├── register.html
├── forgot-password.html
├── dashboard.html
├── add-task.html
├── edit-task.html
│
├── style.css
│
├── script.js
├── add-task.js
├── edit-task.js
├── auth.js
├── firebase.js
├── task.js
│
├── .vscode/
│
└── README.md
```

---

## 🚀 Installation and Execution

### Prerequisites

- Visual Studio Code
- Modern Web Browser
- Firebase Project

---

### Steps

### 1. Clone the repository

```bash
git clone https://github.com/Vinutha-Reddy/to-do-list.git
```

### 2. Open the project

Open the folder using Visual Studio Code.

### 3. Configure Firebase

Open the `firebase.js` file and replace the placeholder values with your own Firebase project credentials.

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

> **Note:** Configure your own Firebase project by updating the `firebase.js` file with your Firebase project credentials before running the application.

### 4. Run the application

Open

```
index.html
```

using Live Server extension or any local web server.

---

## ⚙️ Key Functionalities

### User Authentication

- User Registration
- User Login
- Logout

---

### Task Management

- Add Task
- Edit Task
- Delete Task
- Update Task Status

---

### Organization

- Search Tasks
- Category Management
- Priority Levels
- Due Date Tracking

---

### User Experience

- Responsive Design
- Dark Mode
- Simple Dashboard
- Clean Navigation

---

### Cloud Storage

- Firebase Firestore stores task data.
- Tasks are retrieved dynamically from the database.

---

## 🔮 Future Enhancements

- Firebase Authentication integration
- Email Verification
- Password Encryption
- Task Notifications
- Reminder System
- Calendar View
- Drag-and-Drop Task Management
- Task Labels and Tags
- File Attachments
- Task Sharing
- Team Collaboration
- Progress Analytics Dashboard
- Mobile Application
- Offline Synchronization

---

## Educational Purpose

This project demonstrates the development of a modern web-based To-Do List application using HTML, CSS, JavaScript, and Firebase Firestore. It showcases practical implementation of user authentication, CRUD operations, cloud database integration, responsive user interface design, task organization, search functionality, and client-side application development using contemporary web technologies.

---

## Author

Developed as a web-based To-Do List Application project for learning and practical implementation of frontend web development, Firebase cloud services, and modern JavaScript programming concepts.