import dotenv from "dotenv"; //load environment variables from .env file
dotenv.config(); // Load environment variables from .env file
import express from "express";//import express framework
import cors from "cors";//import cors middleware for handling cross-origin requests

const app = express();// Create an instance of the Express application

// Middleware
app.use(cors());// Enable CORS for all routes
app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies 

//test route
app.get("/", (req, res) => {// Define a GET route for the root path
    res.json({ message: "Welcome to the AI Recipe Generator API!" });// Send a JSON response with a welcome message
});

const PORT = process.env.Port || 8000;// Define the port to listen on, using the value from environment variables or defaulting to 8000
app.listen(PORT, () => {// Start the server and listen on the specified port
    console.log(`Server is running on port ${PORT}`);// Log a message indicating that the server is running and on which port
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);// Log the current environment (development, production, etc.)
});