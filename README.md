
# MEAN Stack Application

A full-stack web application built with **MongoDB**, **Express.js**, **Angular**, and **Node.js**.

## Features

- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- Angular standalone components
- User CRUD, authentication (JWT), role-based access, notifications, i18n, theme, state management
- Responsive UI, error handling, and more

## Prerequisites

- Node.js (v14+)
- npm (v6+)
- MongoDB (v4+)
- Angular CLI (optional, for development)

## Project Structure

```
org-team-angular/
├── client/                  # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── features/
│   │   │   │   ├── team/
│   │   │   │   ├── project/
│   │   │   │   └── ...
│   │   │   ├── services/
│   │   │   ├── interceptors/
│   │   │   ├── shared/
│   │   │   ├── core/
│   │   │   └── ...
│   └── package.json
├── server/
│   ├── server.js            # Express server entry
│   ├── .env                 # Environment variables
│   ├── config/
│   ├── controllers/
│   ├── utils/
├── models/
├── routes/
├── middleware/
├── package.json             # Backend dependencies
└── README.md
```

## Installation

### 1. Install Backend Dependencies

```bash
npm install
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

## Running the Application

### 1. Start MongoDB

Make sure MongoDB is running:

```bash
# Windows (service)
net start MongoDB
# Or manual
mongod
```

### 2. Start the Backend Server

```bash
cd server
node server.js
```
The backend runs at [http://localhost:3000](http://localhost:3000)

### 3. Start the Angular Client

```bash
cd ../client
npm start
```
The frontend runs at [http://localhost:4200](http://localhost:4200)

## Environment Variables

Create a `.env` file in the `server/` directory:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/meanstack
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

## API Endpoints

- **GET** `/api/users` - Get all users
- **POST** `/api/users` - Create user
- **POST** `/api/login` - Login (JWT)
- ...and more

## Notes

- All server code and config are now in the `server/` folder.
- All Angular code is in `client/`.
- Update scripts and paths if you deploy or use Docker.

---

**Happy Coding! 🚀**
