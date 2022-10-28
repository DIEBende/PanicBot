const { Discord, Client, EmbedBuilder } = require("discord.js");

module.exports = {
  name: "teszt",
  timeout: 1,
  run: async (client, message, args) => {
    const target = message.mentions.members.first();
    if (!target) return message.channel.send("Nem jelöltél meg embert.");

    if (!message.member.permissions.has("MANAGE_ROLES"))
      return message.channel.send("Nincs jogod ehhez: `Rangkezelés`");

    target.roles.add("831470459639300126");
  },
};
