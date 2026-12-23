# Assignment 2: Personal Portfolio Management System (Express.js)

**Name:** Eraly Rempel
**Group:** SE-2512

## Objective

Develop a backend REST API using Node.js and Express.js for managing personal portfolio profiles following the MVC architecture, modular routing, middleware validation, and centralized error handling.

## Project Structure

```text
Ass 2/
├── app.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── controllers/
│   └── profileController.js
├── middleware/
│   ├── validateProfile.js
│   └── errorHandler.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
└── screenshots/
```  ├── screen1.png
     ├── screen2.png
     ├── screen3.png
     ├── screen4.png
     ├── screen5.png
     └── screen6.png


## Setup & Run

1. Install dependencies:

   ```bash
   npm install
   ```
2. Start the server:

   ```bash
   node server.js
   ```

   The server runs on `http://localhost:3000`.

## API Endpoints

Base URL: `http://localhost:3000/api/profiles`

| Method | Endpoint | Description | Expected Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profiles` | Retrieve all profiles | `200 OK` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile | `200 OK` / `400` / `404` |
| `POST` | `/api/profiles` | Create a new profile (`name`, `email`, `title`, `bio`) | `201 Created` / `400` |
| `PUT` | `/api/profiles/:id` | Update an existing profile | `200 OK` / `400` / `404` |
| `DELETE` | `/api/profiles/:id` | Delete a profile | `200 OK` / `400` / `404` |


## Postman Testing & Screenshots

### GET /api/profiles — Retrieve all profiles

![GET all profiles](screenshots/screen1.png)

### POST /api/profiles — Create a profile (201 Created)

![POST create profile](screenshots/screen2.png)


### PUT /api/profiles/:id — Update profile

![PUT update profile](screenshots/screen3.png)

### DELETE /api/profiles/:id — Delete profile

![DELETE profile](screenshots/screen4.png)

### Validation Error — Missing required fields (400 Bad Request)

![400 validation error](screenshots/screen5.png)

### Not Found Error — Nonexistent ID or unknown route (404 Not Found)

![404 not found](screenshots/screen6.png)

## Summary

At the end the work was interesting, we understood how postman works and abilities of express, I had problems only with getting status outputs.