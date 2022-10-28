const { EmbedBuilder } = require("discord.js");
const { readdirSync } = require("fs");
const prefix = require("../../config.json").prefix;

module.exports = {
  name: "help",
  aliases: ["h"],
  timeout: 36000,
  description: "Kiírja a bot parancsait.",
  run: async (client, message, args) => {
    if (!args[0]) {
      const embed = new EmbedBuilder()
        .setTitle("PanicNetwork Help")
        .setDescription("ℹ  *Általános parancsok:*")
        .addFields({
          name: "A parancsok elé oda kell írni egy csillagot! (*)",
          value:
            "<a:tick2:1000720387228831814> `*ötletek` `<üzenet>` \n <a:tick2:1000720387228831814> `*buy` `<üzenet>` \n <a:tick2:1000720387228831814> `*sell` `<üzenet>`  \n <a:tick2:1000720387228831814> `*mc-info` `<üzenet>`",
          inline: false,
        })
        .addFields({
          name: " \n 👑 Fejlesztők",
          value: "Bende, 𝑀𝑟.𝐵",
          inline: true,
        })
        .setFooter({
          text: client.user.username,
          iconURL: client.user.displayAvatarURL(),
        })
        .setTimestamp()
        .setColor("Green");
      message.reply("Az adatokat elküldtem privátban.");
      return message.author.send({ embeds: [embed] });
    } else {
      const command =
        client.commands.get(args[0].toLowerCase()) ||
        client.commands.find(
          (c) => c.aliases && c.aliases.includes(args[0].toLowerCase())
        );

      if (!command) {
        const embed = new EmbedBuilder()
          .setTitle(`Helytelen parancs!`)
          .setDescription(
            `Használd a \`${prefix}help\`-et a parancsok megtekintéséhez!`
          )
          .setColor("FF0000");
        return message.channel.send({ embeds: [embed] });
      }

      const embed = new EmbedBuilder()
        .setTitle("Parancs Infók:")
        .setDescription("<> - Muszáj megadni\n[] - Nem muszáj megadni")
        .addFields(
          {
            name: "Prefix",
            value: `\`${prefix}\``,
            inline: true,
          },
          {
            name: "Parancs",
            value: command.name
              ? `\`${command.name}\``
              : "Nincs neve a parancsnak.",
            inline: true,
          },
          {
            name: "Becenevek",
            value: command.aliases
              ? `\`${command.aliases.join("` `")}\``
              : "Nincs.",
            inline: true,
          },
          {
            name: "Használat",
            value: command.usage
              ? `\`${prefix}${command.name} ${command.usage}\``
              : `\`${prefix}${command.name}\``,
            inline: true,
          },
          {
            name: "Leírás",
            value: command.description
              ? command.description
              : "Nincs leírás ehhez a parancshoz.",
            inline: true,
          }
        )
        .setFooter({
          text: `Lekérte: ${message.author.tag}`,
          iconURL: message.author.displayAvatarURL({ dynamic: true }),
        })
        .setTimestamp()
        .setColor("Green");
      return message.channel.send({ embeds: [embed] });
    }
  },
};
