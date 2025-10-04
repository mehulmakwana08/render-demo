const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, Express Server is running!");
});


app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Mehul" }
  ]);
});

app.post("/data", (req, res) => {
  const { name, email } = req.body;
  res.json({ message: "Data received", name, email });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
