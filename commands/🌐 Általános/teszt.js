const { Discord, Client, EmbedBuilder } = require("discord.js");

module.exports = {
  name: "teszt",
  timeout: 1,
  run: async (client, message, args) => {
    message.channel.send(`Szerverek száma: ${client.guilds.cache.size}`);
  },
};
