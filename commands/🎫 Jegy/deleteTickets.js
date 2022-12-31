const {
  Client,
  Message,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const { ownerID } = require("../../config.js");

module.exports = {
  name: "del",
  timeout: 10,
  /**
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   */
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send("Nincs jogod a parancs használatához!");
    }

    const category = message.guild.channels.cache.get(client.TicketCategory);
    category.children.cache.forEach((ch) => ch.delete());
    message.delete();
  },
};
