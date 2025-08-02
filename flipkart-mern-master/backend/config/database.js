const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI;

const connectDatabase = () => {
    if (!MONGO_URI) {
        console.log("MongoDB URI not provided. Running without database connection.");
        return;
    }

    mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
        .then(() => {
            console.log("Mongoose Connected to:", MONGO_URI.replace(/\/\/.*@/, '//***:***@'));
        })
        .catch((error) => {
            console.log("Database connection failed:", error.message);
            console.log("Continuing without database connection...");
        });
}

module.exports = connectDatabase;
