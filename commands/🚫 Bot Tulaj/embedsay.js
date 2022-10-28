const { Client, Message, EmbedBuilder } = require("discord.js");
const { ownerID } = require("../../config.json");

module.exports = {
  name: "embedsay",
  timeout: 10,
  run: async (client, message, args) => {
    message.delete();

    if (!ownerID.includes(message.author.id)) {
      return message.channel.send("Nincs jogod a parancs használatához!");
    }

    const sayEmbed = new EmbedBuilder()
      .setDescription(args.join(" "))
      .setTimestamp()
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      })
      .setColor("Blue");

    message.channel.send({ embeds: [sayEmbed] });
  },
};
