require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

function predict(home, away) {
  const homeWin = Math.floor(Math.random() * 40) + 30;
  const awayWin = Math.floor(Math.random() * 30) + 20;
  const draw = 100 - (homeWin + awayWin);

  return {
    homeWin,
    draw,
    awayWin
  };
}

app.get("/predictions", async (req, res) => {
  try {
    const date = req.query.date;

    const response = await axios.get(
      `https://v3.football.api-sports.io/fixtures?date=${date}`,
      {
        headers: {
          "x-apisports-key": process.env.API_KEY
        }
      }
    );

    const matches = response.data.response.slice(0, 10).map(match => {
      return {
        match: `${match.teams.home.name} vs ${match.teams.away.name}`,
        prediction: predict()
      };
    });

    res.json(matches);

  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: "Error API" });
  }
});

app.listen(3001, () => {
  console.log("Servidor IA activo en puerto 3001");
});