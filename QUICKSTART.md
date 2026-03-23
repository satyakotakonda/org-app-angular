# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

Or use the convenience command:
```bash
npm run install-all
```

### Step 2: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**Mac/Linux:**
```bash
mongod
```

### Step 3: Run the Application

**Option A - Use the launcher script (Windows):**
```bash
start.bat
```

**Option B - Manual start:**

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
npm start
```

**Terminal 2 (Frontend):**
```bash
cd client
npm start
```

## 📱 Access the Application

- **Frontend:** http://localhost:4200
- **Backend API:** http://localhost:3000
- **API Docs:** http://localhost:3000 (shows available endpoints)

## 🧪 Test the API

### Create a User
```bash
curl -X POST http://localhost:3000/api/users ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"age\":30}"
```

### Get All Users
```bash
curl http://localhost:3000/api/users
```

## 📝 What You Can Do

1. **Add Users** - Fill out the form on the left side
2. **View Users** - See all users in the table on the right
3. **Delete Users** - Click the delete button for any user
4. **Refresh** - Click refresh to reload the user list

## 🛠️ Development Commands

```bash
# Backend with auto-reload
npm run dev

# Frontend development server
npm run client

# Build frontend for production
npm run build
```

## ❓ Troubleshooting

**MongoDB not connecting?**
- Make sure MongoDB is running
- Check if port 27017 is available

**Port 3000 already in use?**
- Change PORT in `.env` file

**Port 4200 already in use?**
- Angular will automatically suggest port 4201

**CORS errors?**
- Backend is configured to allow all origins in development

## 📚 Learn More

See [README.md](README.md) for detailed documentation.
