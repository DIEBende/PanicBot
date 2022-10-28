const { Client, Message, EmbedBuilder } = require("discord.js");

module.exports = {
  name: "ötlet",
  aliases: ["ö", "ötletek"],
  timeout: 36000,
  run: async (client, message, args) => {
    message.delete();

    const ötlet = client.channels.cache.find(
      (channel) => channel.id === "1011740383027417100"
    );

    const ötletEmbed = new EmbedBuilder()
      .setTitle(`Új ötlet ${message.author.username}-tól/től`)
      .setDescription(
        `${args.join(" ")}\n **Parancs használata**\n *ötlet (szöveg)`
      )
      .setTimestamp()
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      })
      .setColor("Blue")
      .setThumbnail(message.author.displayAvatarURL({ dynamic: true }));

    let emojis = [
      "<a:tick2:1000720387228831814>",
      "<a:tick1:1000720384582238279>",
    ];

    const msg = await ötlet.send({ embeds: [ötletEmbed] });
    for (const emoji of emojis) {
      msg.react(emoji);
    }
  },
};
