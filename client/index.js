const client = require("../index.js");
const { GiveawayClient } = require("reconlx");
const config = require("../config.js");

const giveaway = new GiveawayClient(client, {
  mongoURI: config.mongo_url,
  emoji: "🎮",
  defaultColor: "00f3ff",
});

module.exports = giveaway;
console.log("Giveaway ✅");
