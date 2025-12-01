const express = require("express");
const path = require("path");
const app = express();

// Serve static files from "public"
app.use(express.static(path.join(__dirname, "public")));

// Auto redirect to index.html for all unknown routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


// Render provides PORT dynamically
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
