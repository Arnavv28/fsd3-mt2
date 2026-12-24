https://campus-event-registration-00lh.onrender.com




# Campus Event Registration System

A full-stack web application built using React, Node.js, Express.js, and MongoDB to manage campus events and student registrations.

## Features

- Dashboard displaying total events and registrations.
- Add new campus events.
- View all available events.
- Delete existing events.
- Student registration for campus events.
- View registered students.
- Prevent duplicate student registrations for the same event.
- Check event capacity before accepting registrations.
- MongoDB database integration.
- Responsive user interface using Tailwind CSS.

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

## Project Structure

```text
fsd3-mt2/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Database

Database Name: `CampusEventDB`

Collections:
- `events`
- `registrations`

Mongoose timestamps are enabled to store creation and update dates.

## API Endpoints

### Events

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Create an event |
| GET | `/api/events` | Get all events |
| DELETE | `/api/events/:id` | Delete an event |

### Registrations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/registrations` | Register a student |
| GET | `/api/registrations` | Get all registrations |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Arnavv28/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas URI.

### 4. Start the backend

```bash
npm start
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend development server

```bash
npm run dev
```

Open the local Vite URL shown in your terminal.

## Deployment

The application can be deployed as a single Render Web Service.

- Build Command:

```bash
npm install --prefix backend && npm install --prefix frontend && npm run build --prefix backend
```

- Start Command:

```bash
npm start --prefix backend
```

Configure the following environment variables in Render:

| Variable | Value |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `NODE_ENV` | `production` |

## Author

**Name:** Your Name  
**Roll Number:** Your Roll Number

## License

This project was developed as part of the Full Stack Development practical assignment.