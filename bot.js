require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");

const TOKEN = process.env.:AAGkzfBqrql5CCepECJ0HrnzD92P0Cil59A;
const API_KEY = process.env.81e67a1ef566e8da0db02f0330e60e3b;
const bot = new TelegramBot(TOKEN, { polling: true });

async function getMatches() {

  const response = await axios.get(
    "https://v3.football.api-sports.io/fixtures?date=2026-05-20",
    {
      headers: {
        "x-apisports-key": API_KEY
      }
    }
  );

  return response.data.response.slice(0, 5);
}

bot.onText(/\/start/, (msg) => {

  bot.sendMessage(
    msg.chat.id,
    "⚽ Bot de fútbol IA activo"
  );

});

bot.onText(/\/hoy/, async (msg) => {

  try {

    const matches = await getMatches();

    let text = "⚽ Partidos reales:\n\n";

    matches.forEach(match => {

      text += `${match.teams.home.name} vs ${match.teams.away.name}\n`;

    });

    bot.sendMessage(msg.chat.id, text);

  } catch (err) {

    console.log(err.message);

    bot.sendMessage(
      msg.chat.id,
      "❌ Error conectando API"
    );

  }

});

console.log("Bot funcionando...");