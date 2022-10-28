const { WebhookClient, Client, Message, EmbedBuilder } = require("discord.js");
const { ownerID } = require("../../config.json");

module.exports = {
  name: "rangbuy",
  aliases: ["rb"],
  timeout: 10,
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send(
        "Nincs jogod a parancs használatához! <a:no:833364293416255518>"
      );
    }

    const wc = new WebhookClient({
      url: "https://discord.com/api/webhooks/1035525797928255539/MzJvV1JO2G3byOztmxZtW5BZhHtp0SiVaA9nQZ1lxxLRYYee36KWJz5Y4PsJuBMBKCTs",
    });

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle("Vegyé rangot")
      .setURL("https://discord.com/guidelines")
      .setDescription("szöveg")
      .addFields({
        name: "még valami szöveg",
        value: "itt is",
      })
      .addFields({
        name: "A változás jogát fenntartjuk!",
        value: "play.panicnetwork.hu",
        inline: true,
      })
      .setImage(
        "https://cdn.discordapp.com/attachments/754756596944470237/1035523479174393941/rang_vasarlas-1.png"
      )
      .setFooter({ text: "Jó játékot kíván a PanicNetwork csapata! 😊" });

    wc.send({
      //username : message.author.name,
      //avatarURL : message.author.displayAvatarURL({ dynamic : true }),
      embeds: [embed],
    });
  },
};
