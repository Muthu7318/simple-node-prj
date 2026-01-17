const express = require("express");
const app = express();

app.use(express.json()); // to read JSON body

// Test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Sample POST API
app.post("/api/data", (req, res) => {
  const { name, age } = req.body;

  res.json({
    message: "Data received successfully testing",
    data: { name, age },
  });
});

// Important for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
