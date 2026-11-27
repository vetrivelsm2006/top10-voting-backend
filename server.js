require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Safety check (important for cloud)
if (!MONGO_URI) {
  console.error("MONGO_URI is not defined");
  process.exit(1);
}

const client = new MongoClient(MONGO_URI);

let db;

async function startServer() {
  try {
    await client.connect();
    db = client.db("top10VotingDB");
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

// Health check route (used by Render)
app.get("/", (req, res) => {
  res.status(200).send("Top-10 Voting Backend is running");
});

startServer();

