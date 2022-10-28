const giveawayClient = require("../../client");
const { Client, Message, EmbedBuilder } = require("discord.js");
const ms = require("ms");

module.exports = {
  name: "gwstart",
  timeout: 10,
  run: async (client, message, args) => {
    /*if(message.member.permissions.has('MANAGE_MESSAGES'))*/
    return message.channel.send("Nincs jogosultságod a parancs használatához.");

    const channel = message.mentions.channels.first();
    if (!channel) return message.channel.send("Nincs csatorna megadva.");

    let time = args[1];
    if (!time) return message.channel.send("Nincs idő megadva.");
    time = ms(time);

    giveawayClient.start({
      channel: channel,
      time: time,
      hostedBy: message.author,
      description: "Csak egy giveaway.",
      winners: 1,
      prize: "asd",
    });
  },
};
