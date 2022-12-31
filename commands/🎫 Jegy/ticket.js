const {
  Client,
  Message,
  EmbedBuilder,
  ButtonInteraction,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const Discord = require("discord.js");

module.exports = {
  name: "open",
  timeout: 10,
  /**
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   * @param {ButtonInteraction} interaction
   */
  run: async (client, message, args, interaction) => {
    /// jegy nyitas

    const ch = message.guild.channels.cache.find(
      (ch) => ch.name === message.author.id
    );
    if (ch)
      return message.channel.send({ content: "Már van egy nyitott jegyed." });

    /// szam generalas

    let channelName;

    /*for (let i = 1; i < 10000; i++) {
      //console.log(category.children.cache.toJSON());
      const category = message.guild.channels.cache.get(client.TicketCategory);
      const channel = category.children.cache.find(
        (ch) => ch.name == `hiba-jegy-${i}`
      );
      if (!channel) {
        channelName = `hiba-jegy-${i}`;
        break;
      }
    }*/

    /// csatorna generalas

    if (interaction) {
      channelName = interaction.member.id;
    } else {
      channelName = message.author.id;
    }

    const ticketchannel = await message.guild.channels
      .create({
        name: channelName,
        type: 0,
        parent: client.TicketCategory,
        permissionOverwrites: [
          {
            id: message.guild.id,
            deny: [Discord.PermissionsBitField.Flags.ViewChannel],
          },
          {
            id: message.author.id,
            allow: [
              Discord.PermissionsBitField.Flags.ViewChannel,
              Discord.PermissionsBitField.Flags.SendMessages,
              Discord.PermissionsBitField.Flags.AddReactions,
              Discord.PermissionsBitField.Flags.AttachFiles,
            ],
          },
        ],
      })
      .then(async (channel) => {
        const gombok = new ActionRowBuilder().addComponents([
          new ButtonBuilder()
            .setCustomId("cancel")
            .setLabel("Lezárás")
            .setStyle(ButtonStyle.Danger)
            .setEmoji("🔒"),

          new ButtonBuilder()
            .setCustomId("cancelreason")
            .setLabel("Lezárás indokkal")
            .setStyle(ButtonStyle.Danger)
            .setEmoji("🔏"),
        ]);

        channel.send({
          embeds: [
            new EmbedBuilder()
              .setTitle("Hibajegy igénylés.")
              .setColor("Green")
              .setDescription(
                "Kérjük írja le a problémát, és várja meg a választ, az egyik staff nem sokára válaszol!"
              ),
          ],
          components: [gombok],
        });
      });

    /// "sikeres" embed

    const ticket = new EmbedBuilder()
      .setTitle("Jegy")
      .setColor("Blue")
      .setDescription(
        `Sikeresen nyitottál egy jegyet, kattints ide: <#${
          message.guild.channels.cache.find((ch) => ch.name == channelName).id
        }>`
      );
    if (interaction) interaction.reply({ embeds: [ticket], ephemeral: true });
  },
};
