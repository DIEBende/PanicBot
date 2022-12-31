const {
  Client,
  Message,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

module.exports = {
  name: "ticket",
  timeout: 10,
  /**
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   */
  run: async (client, message, args) => {
    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle("Hibaejegy igénylés.")
      .setDescription(
        "Itt tudsz szerverrel kapcsolatos hibákat jelenteni, vagy általános segítséget kérhetsz."
      )
      .setFooter({ text: "Jó játékot kíván a PanicNetwork csapata! 😊" });

    const gomb = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("agree")
        .setLabel("Hiba jelentése / Általános segítség")
        .setStyle(ButtonStyle.Primary)
        .setEmoji("✉")
    );
    message.channel.send({ embeds: [embed], components: [gomb] });
  },
};
