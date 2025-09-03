# Node Express MongoDB Practice

A professional practice project demonstrating how to build a RESTful API using Node.js, Express, and MongoDB. This project generates dummy user data and provides endpoints to create and retrieve users from a MongoDB database.

## Features
- Express server setup with modular routing
- MongoDB integration using Mongoose
- Environment variable support via dotenv
- Dummy data generation using @faker-js/faker
- RESTful API endpoints for creating and retrieving users

## Project Structure
```
index.js                # Main server file
controller/
  dummyController.js    # Controller logic for API endpoints
model/
  dummymodel.js        # Mongoose schema/model definition
routes/
  dummyRoute.js        # API route definitions
```

## Getting Started

### Prerequisites
- Node.js (v18 or above recommended)
- MongoDB instance (local or cloud)

### Installation
1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd Express-MongoDb
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the root directory and add:
   ```env
   PORT=3000
   MONGO_URL=mongodb://localhost:27017/your-db-name
   ```

### Running the Project
```sh
npm start
```
The server will start on the port specified in your `.env` file.

## API Endpoints
- `POST /api/create` — Generates and inserts 10 dummy users into the database.
- `GET /api/get` — Retrieves all users from the database.
- `GET /` — Home page with a button to trigger dummy data creation.

## Technologies Used
- Node.js
- Express
- MongoDB & Mongoose
- dotenv
- @faker-js/faker

## License
This project is licensed under the ISC License.

## Author
Your Name
