const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");

const PORT = process.env.PORT || 3000; // Fixed bitwise OR operator
const MONGO_URI = "mongodb://127.0.0.1:27017/bin-dec-hex-mentor";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:4200", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// App-wide logging middleware
app.use((req, res, next) => {
  const { method, url, body } = req;
  const timestamp = new Date().toISOString();
  console.log(
    `${timestamp}: ${method} request to ${url} with the JSON body ${JSON.stringify(
      body
    )} has been sent`
  );
  next();
});

// Import routes
const taskRoutes = require("./routes/task-routes");
app.use("/tasks", taskRoutes);

// Serve the Angular app from the 'dist' directory
app.use(express.static(path.join(__dirname, "../frontend/dist/client-app"))); // Replace 'your-angular-app-name' with your app's actual name

// Redirect all other requests to the Angular app
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/client-app/index.html")); // Replace 'your-angular-app-name'
});

// App-wide error handling middleware
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message,
  });
});

// MongoDB connection
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB", error);
    process.exit(1);
  });

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
