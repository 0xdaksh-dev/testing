import express from "express";

const app = express();

const APP_ID = 1091500;

app.get("/players", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${APP_ID}`
    );

    const data = await response.json();

    res.json({
      game: "Cyberpunk 2077",
      players: data.response.player_count,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch player count",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});