# College Event Management Portal

A comprehensive web-based platform for managing college events, designed to streamline interactions between students, admins, and superadmins.

## 🚀 Overview

This project is a **Static Web Application** backed by **Google Firebase**. It provides real-time event management capabilities without the need for a traditional backend server setup. The application runs directly in the browser using ES Modules and connects to Firebase services (Authentication, Firestore) via CDN.

## 🛠️ Tech Stack

*   **Frontend**: HTML5, CSS3, JavaScript (ES6+ Modules)
*   **Backend / BaaS**: Google Firebase
    *   **Authentication**: Email/Password login handling
    *   **Firestore**: NoSQL database for storing users, events, and chats
*   **Hosting**: Firebase Hosting (configured)

## 📂 Project Structure

```text
event-management/
├── event-management/       # 🟢 SOURCE CODE (Working Directory)
│   ├── css/               # Stylesheets
│   ├── js/                # JavaScript logic (Firebase logic included)
│   ├── *.html             # Application pages (Dashboards, Chats, etc.)
│   └── index.html         # Entry point (Login/Signup)
├── public/                 # 🚀 DEPLOYMENT DIRECTORY (Firebase Hosting)
├── firebase.json           # Firebase Hosting configuration
└── README.md               # Project documentation
```

## ✨ Features

### 👨‍🎓 Student
*   **Dashboard**: View upcoming and past events.
*   **Registration**: Sign up for events.
*   **Profile**: Manage personal details.
*   **Chat**: Interact with admins.

### 👮 Admin
*   **Event Management**: Create, update, and manage events.
*   **Student Interactions**: Chat with registered students.
*   **Notifications**: Send updates to students.

### 🦸 Superadmin
*   **Overview**: View all system activities and statistics.
*   **User Management**: Manage admins and students.
*   **System-wide Chat**: Direct communication channels.

## 💻 How to Run Locally

Since this project uses JavaScript ES Modules (`type="module"`), you cannot simply double-click the HTML files. You must use a local web server.

### Prerequisites
*   **Node.js** (optional, recommended for `serve`) OR **Python**

### Option 1: Using Node.js (npx)
If you have Node.js installed, this is the easiest way:

1.  Open your terminal/command prompt.
2.  Navigate to the source directory:
    ```bash
    cd event-management/event-management
    ```
3.  Start a local server:
    ```bash
    npx serve .
    ```
4.  Open the URL provided (usually `http://localhost:3000`) in your browser.

### Option 2: Using Python
If you have Python installed:

1.  Navigate to the source directory:
    ```bash
    cd event-management/event-management
    ```
2.  Start a simple HTTP server:
    ```bash
    python -m http.server
    ```
3.  Open `http://localhost:8000` in your browser.

## 🌐 Deployment Configuration

The project is configured for **Firebase Hosting**.
*   The `firebase.json` file points to the `public/` directory for deployment.
*   Note: The active source code currently resides in `event-management/`. Ensure your build pipeline or manual process copies/minifies files from `event-management/` to `public/` before deploying, or update `firebase.json` to point to the correct source if serving directly.
