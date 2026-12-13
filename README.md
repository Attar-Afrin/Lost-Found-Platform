# findIT – Lost and Found Platform

## Project Overview

findIT is a web-based Lost and Found Platform developed to help users manage lost and found items through a simple and user-friendly interface.

The application provides functionality to add, view, update, and delete item records. It uses a React frontend, Node.js and Express backend, and MongoDB Atlas for database management.

## Features

- Add new lost and found item records.
- View available item records.
- Update existing item details.
- Delete item records.
- Store and manage data using MongoDB Atlas.
- Connect the React frontend with the Express backend.
- Perform CRUD operations through the application interface.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## Project Structure

```text
findIT/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── docs/
│   └── screenshots/
│       ├── frontend/
│       └── mongodb/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Attar-Afrin/Lost-Found-Platform.git
```

### 2. Navigate to the Project

```bash
cd Lost-Found-Platform
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `server` folder and configure your MongoDB Atlas connection string using the environment variable name expected by the backend configuration.

Never upload your `.env` file or database credentials to GitHub.

### 6. Run the Backend

From the server folder:

```bash
npm run dev
```

Backend: `http://localhost:5000`

### 7. Run the Frontend

From the client folder:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Keep both frontend and backend terminals running while using the application.

## API Testing

The backend CRUD APIs were tested using Postman.

- Create item – POST
- Retrieve items – GET
- Update item – PUT
- Delete item – DELETE

The corresponding operations were also tested through the frontend interface.

## Application Screenshots

### Frontend

Add your frontend screenshots to `docs/screenshots/frontend/`.


![Home Page](C:\Users\attar\OneDrive\Desktop\FindIT\screenshot\body.png)

![Items List](docs/screenshots/frontend/items-list.png)

![Add Item](docs/screenshots/frontend/add-item.png)

### MongoDB Atlas

Add your MongoDB screenshots to `docs/screenshots/mongodb/`.

![MongoDB Database](docs/screenshots/mongodb/database.png)

![MongoDB Collection](docs/screenshots/mongodb/items-collection.png)

## Learning Outcomes

- Developed a full-stack web application.
- Practiced React frontend development.
- Implemented backend APIs using Node.js and Express.
- Connected an application to MongoDB Atlas using Mongoose.
- Implemented and tested CRUD operations.
- Practiced API testing using Postman.
- Used Git and GitHub for version control and project management.

## Author

**Attar Afrin**

GitHub: https://github.com/Attar-Afrin

LinkedIn: https://www.linkedin.com/in/attar-afrin/

---

**Project:** findIT – Lost and Found Platform
