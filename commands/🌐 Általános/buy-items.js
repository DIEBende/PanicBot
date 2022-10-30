const { Client, Message, EmbedBuilder } = require("discord.js");

module.exports = {
  name: "buy-item",
  aliases: ["b-i", "buy", "b"],
  timeout: 30 * 1000,
  run: async (client, message, args) => {
    message.delete();

    if (!args[0])
      return message.channel.send({
        content: "Meg kell adnod egy eladni kívánt terméket.",
      });

    const bazar = client.channels.cache.find(
      (channel) => channel.id === "1012065880236101656"
    );

    const bazarEmbed = new EmbedBuilder()
      .setTitle(
        `${message.author.username} a követkető tárgyat vagy tárgyakat venné meg:`
      )
      .setDescription(args.slice(0).join(" "))
      .setTimestamp()
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      })
      .setColor("Blue")
      .setThumbnail(message.author.displayAvatarURL({ dynamic: true }));

    let emojis = ["🛒", "👛"];

    const msg = await bazar.send({ embeds: [bazarEmbed] });
    for (const emoji of emojis) {
      msg.react(emoji);
    }
  },
};
