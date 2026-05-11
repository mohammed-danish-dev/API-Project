# React API Fetching & Component-Based Application

A modern, fully functional React application built with functional components and hooks, demonstrating best practices for API integration, state management, and component composition.

![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-8.0.12-646CFF?style=flat&logo=vite)
![Axios](https://img.shields.io/badge/Axios-1.7.7-5A29E4?style=flat&logo=axios)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Integration](#api-integration)
- [Components](#components)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

This is a comprehensive React application that demonstrates professional development practices including:
- **React Functional Components** with Hooks (useState, useEffect)
- **Asynchronous API Integration** using Axios
- **Real-time Search & Filtering** functionality
- **User Management** (Display, Search, Delete)
- **Error Handling** with user-friendly retry mechanisms
- **Responsive Full-Screen Desktop Layout**
- **Modern CSS Styling** with smooth transitions

The application fetches user data from a public API and provides an intuitive interface for browsing, searching, and managing users.

---

## ✨ Features

- ✅ **Fetch Users from REST API** - Real-time data integration
- ✅ **Real-time Search** - Filter users by name instantly
- ✅ **User Deletion** - Remove users from the list
- ✅ **Loading States** - Visual feedback during API calls
- ✅ **Error Handling** - Graceful error display with retry functionality
- ✅ **Responsive Layout** - 4-column grid for desktop displays
- ✅ **Modern UI** - Clean, professional design with hover effects
- ✅ **Reusable Components** - Modular and maintainable code structure
- ✅ **ES6+ JavaScript** - Arrow functions, destructuring, async/await

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.6 | UI Library - Functional Components & Hooks |
| **Vite** | 8.0.12 | Build Tool & Dev Server |
| **Axios** | 1.7.7 | HTTP Client for API Calls |
| **JavaScript (ES6+)** | - | Language - Arrow Functions, Destructuring, Template Literals |
| **CSS3** | - | Styling - Flexbox, Grid, Transitions |
| **Node.js** | Latest LTS | Runtime Environment |
| **npm** | 8.0+ | Package Manager |

---

## 📁 Project Structure

```
task/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── SearchBar.jsx          # Search input component
│   │   └── UserCard.jsx            # Individual user display card
│   ├── services/
│   │   └── api.js                  # Centralized API service
│   ├── App.jsx                     # Main application component
│   ├── App.css                     # Application styles
│   ├── index.css                   # Global styles & CSS variables
│   └── main.jsx                    # React DOM render entry point
├── index.html                      # HTML template
├── vite.config.js                  # Vite configuration
├── eslint.config.js                # ESLint rules
├── package.json                    # Dependencies & scripts
└── README.md                       # Project documentation
```

---

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohammed-danish-dev/API-Project.git
   cd task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5174
   ```

---

## 📖 Usage

### Main Features

1. **View Users**
   - Application loads users automatically on startup
   - Users displayed in a 4-column responsive grid
   - Each card shows: Name, Username, Email, Phone, Website, Company, City

2. **Search Users**
   - Type in the search box to filter users by name
   - Real-time filtering as you type
   - Case-insensitive search

3. **Delete User**
   - Click the delete button on any user card
   - User is immediately removed from the display
   - List updates dynamically

4. **Handle Errors**
   - If API fails, error message displays with retry button
   - Click "Retry" to reload the application and try again

---

## 🔌 API Integration

### Endpoint Details

- **Base URL:** `https://jsonplaceholder.typicode.com`
- **Endpoint:** `/users`
- **Method:** `GET`
- **Response:** Array of 10 user objects

### Response Structure
```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz",
  "address": {
    "street": "Kulas Light",
    "suite": "Apt. 556",
    "city": "Gwenborough",
    "zipcode": "92998-3874",
    "geo": { "lat": "-37.3159", "lng": "81.1496" }
  },
  "phone": "1-770-736-8031",
  "website": "hildegard.org",
  "company": {
    "name": "Romaguera-Crona",
    "catchPhrase": "Multi-layered client-server neural-net",
    "bs": "harness real-time e-markets"
  }
}
```

### Service Implementation
The API service is centralized in `src/services/api.js`:
```javascript
export const fetchUsers = async () => {
  const response = await axios.get(`${API_URL}/users`);
  return response.data;
};
```

---

## 🧩 Components

### 1. **App.jsx** (Main Component)
- **Responsibility:** State management, API calls, business logic
- **State:** `users`, `filteredUsers`, `searchTerm`, `loading`, `error`
- **Functions:**
  - `loadUsers()` - Fetches users from API
  - `handleSearch()` - Filters users by search term
  - `handleDeleteUser()` - Removes user from list
  - `handleRetry()` - Reloads page on error
- **Hooks Used:** `useState`, `useEffect`

### 2. **SearchBar.jsx** (Controlled Input Component)
- **Props:** `searchTerm`, `onSearchChange`
- **Functionality:** Real-time search filtering
- **Input:** Text input with placeholder "Search users by name..."

### 3. **UserCard.jsx** (Presentational Component)
- **Props:** `user`, `onDelete`
- **Displays:** User information in card format
- **Actions:** Delete button to remove user

### 4. **api.js** (Service Module)
- **Purpose:** Centralized API communication
- **Functions:** `fetchUsers()` - Async API call with error handling
- **Dependencies:** Axios

---

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

### Development Server
- **Port:** 5174
- **Auto-reload:** Enabled (HMR)
- **URL:** `http://localhost:5174`

---

## 🎨 Styling Features

- **Color Scheme:**
  - Primary: `#667eea` (Purple)
  - Background: `#f5f7fa` (Light Gray)
  - Error: `#d32f2f` (Red)
  - Header: `#343333` (Dark)
  - Card: `rgb(5, 106, 129)` (Teal)

- **Responsive Features:**
  - Full-screen desktop layout (100% width)
  - 4-column fixed grid
  - Smooth hover transitions
  - Professional shadow effects

---

## 🧠 ES6+ Concepts Used

- ✅ Arrow Functions
- ✅ Destructuring (Objects & Arrays)
- ✅ Template Literals
- ✅ Async/Await
- ✅ Higher-Order Functions (map, filter)
- ✅ Spread Operator
- ✅ const/let scoping

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit changes (`git commit -m 'Add YourFeature'`)
4. Push to branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Mohammed Danish**  
GitHub: [@mohammed-danish-dev](https://github.com/mohammed-danish-dev)  
Repository: [API-Project](https://github.com/mohammed-danish-dev/API-Project)

---

## 📞 Support

If you encounter any issues or have questions, please open an issue on the [GitHub repository](https://github.com/mohammed-danish-dev/API-Project/issues).

---

**Last Updated:** May 2026  
**Version:** 1.0.0
