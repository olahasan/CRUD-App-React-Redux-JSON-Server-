# CRUD App

A CRUD application built using React, Redux Toolkit, Redux Thunk, and JSON Server.

## Project Structure

- `React/` - Frontend application.
- `JSON-Server/` - Backend and database.
- `info.txt` - Original learning resource.

## Technologies Used

- React
- Redux Toolkit
- Redux Thunk
- JSON Server
- JavaScript

## How to Run the Project

### 1. Start the Backend (JSON Server)

Open a terminal and navigate to:

```bash
cd JSON-Server/book-store-app-server
```

Run:

```bash
npx json-server --watch db.json --port 5000
```

The backend API will be available at:

`http://localhost:5000/posts`

Keep this terminal running.

### 2. Start the Frontend (React)

Open another terminal and navigate to:

```bash
cd React/reduxt-toolkit-thunk-book-app-main/reduxt-toolkit-thunk-book-app-main
```

Install dependencies if needed:

```bash
npm install
```

Start the React application:

```bash
npm start
```

The frontend will open at:

`http://localhost:3001/`

## Important Notes

- Start the JSON Server before using the React application.
- The Backend runs on port `5000`.
- The Frontend runs on port `3001`.
- Make sure both terminals remain running while using the application.

## Screenshot 
![CRUD App Screenshot](./CRUD-APP-Screenshot.jpg)


### Author

GitHub - @olahasan
