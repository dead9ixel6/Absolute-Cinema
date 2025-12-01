const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "absolute-cinema-api" });
});

app.listen(PORT, () => {
  console.log(`Absolute Cinema API running on port ${PORT}`);
});
