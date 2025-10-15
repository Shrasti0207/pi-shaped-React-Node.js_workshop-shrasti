# QuickNotes App - Shrasti Gupta

## Objective
The QuickNotes App is designed to allow users to **add, view, and delete notes** through a simple interface.  
It demonstrates the integration of a **React frontend** with a **Node.js backend**, performing CRUD operations via REST APIs.

##  Demo Screenshots

###  UI Screens
**Listing all the notes**
![QuickNotes UI](Screenshots/ListingNotes.png)

**After Adding a Note**
![Add Note](Screenshots/AddingNote.png)

**After Deleting a Note**
![Delete Note](Screenshots/DeletedNote.png)

---

###  API Testing (Postman)
**GET /api/notes**
![GET Notes](Screenshots/Postman_GetNote.png)

**POST /api/notes**
![POST Note](Screenshots/Postman_PostNote.png)

**DELETE /api/notes/:id**
![DELETE Note](Screenshots/Postman_DeleteNote.png)

## Server and React Running on port
**Server Ruuning Terminal**
![Server Running](Screenshots/server_running.png)

**React Ruuning Terminal**
![React Running](Screenshots/react_running.png)

---

##  Core Concept Answers

### 1. How React communicates with Node.js
React communicates with Node.js through HTTP requests using **Axios**.  
When a user performs an action (add, view, delete), React sends a request to the Node.js backend API (`/api/notes`).  
Node.js processes it and sends a JSON response back. This is the standard **request-response lifecycle** over REST APIs.

---

### 2. Difference between REST APIs and WebSockets
- **REST APIs** → Client sends requests; server responds once (stateless).  
- **WebSockets** → Persistent, real-time two-way communication (used for chat apps, live updates).  
Use REST for CRUD apps; use WebSockets for live systems like notifications or chats.

---

### 3. Role of Event Loop in Node.js
Node.js uses the **event loop** to handle asynchronous operations non-blockingly.  
It allows Node.js to continue executing other tasks while waiting for I/O (file read, API call, etc.),  
making it efficient for high-performance applications.

---

### 4. Handling async calls & state updates in React
Used **`useState`** to manage note and loading states, and **`useEffect`** to fetch notes on page load.  
Async operations (Axios calls) are wrapped in `async/await` functions.

---

### 5. Improvements for production
- Add database (MongoDB, PostgreSQL) for persistence  
- Add authentication (JWT)  
- Better error handling and input validation  
- Environment variables for API URLs  
- Dockerize for deployment

---
