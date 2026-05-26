# Book Management System

A React-based CRUD application for managing a collection of books. This project was built to demonstrate clean component structure, state management, and API integration using a mock backend.

## 🚀 Features

- **View Books:** Displays a responsive grid of books with their title, author, genre, and publication year.
- **Add New Books:** Form to add new entries to the database.
- **Edit Books:** Populate existing book data into the form for quick updates.
- **Delete Books:** Remove books from the database with a confirmation prompt.
- **Search & Filter:** Real-time search by title or author, and a dropdown to filter by genre.
- **State Handling:** Includes proper loading states and error banners if the API is unreachable.

## 🛠️ Tech Stack

- **Frontend:** React (Bootstrapped with Vite)
- **Styling:** Vanilla CSS (Responsive, Flexbox/Grid)
- **Backend/Mock API:** `json-server`
- **Data Handling:** Native `fetch` API

## 📋 Prerequisites

Make sure you have Node.js installed on your machine.
- [Node.js](https://nodejs.org/) (v16 or higher recommended)

## 💻 Local Setup & Installation

1. **Clone the repository and navigate into the project:**
   ```bash
   git clone https://github.com/formaxx786/nexgensisBMS
   cd nexgensisBMS

Because this project uses `json-server`, you need to run two separate processes.

1. **Install dependencies:** `npm install`
2. **Start the Mock Database (Terminal 1):** `npm run server`
3. **Start the React Application (Terminal 2):** `npm run dev`
   
