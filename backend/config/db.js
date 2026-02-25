//connection to neon postgres database

//set up connection to database

import dotenv from 'dotenv';

dotenv.config(); // Load environment variables from .env file

import { Pool } from 'pg'; // Import the Pool class from the pg module
// Create a new pool instance with the connection string from environment variables
const pool = new Pool({
    connectionString: process.env.DATABASE_URL, // Use the DATABASE_URL from environment variables
    ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false, // Configure SSL if DATABASE_URL is provided
});

pool.on('connect', () => {
    console.log('Connected to the database'); // Log a message when the connection to the database is established
});

pool.on('error', (err) => {
    console.error('Database connection error:', err); // Log any errors that occur with the database connection
    process.exit(-1); // Exit the process with an error code
   });

export default {
    query: (text, params) => pool.query(text, params), 
    pool, // Export the pool instance for use in other parts of the application
      
} // Export the pool instance for use in other parts of the application