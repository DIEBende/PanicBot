const Discord = require("discord.js");
const { prefix } = require("../../config.json");

module.exports = {
  name: "clear",
  aliases: ["delete"],
  usage: "<szám>",
  timeout: 3600,
  description: "Kitöröl egy bizonyos mennyiségű üzenetet.",
  run: async (client, message, args) => {
    message.delete();
    if (
      !message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)
    ) {
      return message.channel.send(
        "A parancs használatához `Üzenetek Kezelése` jogra van szükséged!"
      );
    }
    if (
      !message.guild.members.me.permissions.has(
        PermissionsBitField.Flags.ManageMessages
      )
    ) {
      return message.channel.send(
        "A parancs futtatásához `Üzenetek Kezelése` jogra van szükségem!"
      );
    }
    if (!args[0]) {
      const embed = new Discord.EmbedBuilder()
        .setTitle("Hiányzó Adatok")
        .setColor("Red")
        .setDescription(
          `Meg kell adnod, hogy mennyi üzenenet akarsz törölni.\nHasználat: \`${prefix}purge <szám>\``
        )
        .setTimestamp()
        .setFooter({
          text: client.user.username,
          iconURL: client.user.displayAvatarURL(),
        });
      return message.channel.send({ embeds: [embed] });
    }
    const amountToDelete = Number(args[0], 10);

    if (isNaN(amountToDelete))
      return message.channel.send("Kérlek adj meg egy létező számot");
    if (!Number.isInteger(amountToDelete))
      return message.channel.send("Kérlek adj meg egy egész számot");
    if (!amountToDelete || amountToDelete < 2 || amountToDelete > 100)
      return message.channel.send("A számnak `2` és `100` között kell lennie");
    const fetched = await message.channel.messages.fetch({
      limit: amountToDelete,
    });

    try {
      await message.channel.bulkDelete(fetched).then((messages) => {
        message.channel.send({
          content: `Kitöröltem \`${messages.size}\` üzenetet`,
        });
        function del() {
          messages.delete();
        }
        setTimeout(del, 3000);
      });
    } catch (err) {
      console.log(err);
      message.channel.send({
        content:
          "Nem tudtam kitörölni az üzeneteket. Győződj meg róla, hogy az üzenetek 14 napon belül lettek küldve!",
      });
    }
  },
};
