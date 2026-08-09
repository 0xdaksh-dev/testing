import express from "express";

const app = express();

app.get("/", (req, res) => {
  const japanTime = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Tokyo",
  });

  res.send(`
    <h1>Japan Time</h1>
    <h2>${japanTime}</h2>
  `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});