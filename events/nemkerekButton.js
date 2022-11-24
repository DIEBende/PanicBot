const client = require("../index");
const {
  Client,
  Message,
  EmbedBuilder,
  ActionRowBuilder,
  ModalBuilder,
  ButtonBuilder,
  ButtonStyle,
  InteractionType,
} = require("discord.js");
const Discord = require("discord.js");
const { notifyer } = require("../config.js");

let cancelreasonid = 0;

client.on("interactionCreate", async (interaction) => {
  if (interaction.isButton()) {
    if (interaction.customId === "lma") {
      if (!notifyer.includes(interaction.user.id)) {
        return interaction.reply({
          content:
            "Nem vagy benne az emlékeztető listában. A lista 16:59:59-kor áll vissza",
          components: [
            new ActionRowBuilder().setComponents(
              new ButtonBuilder()
                .setCustomId("back")
                .setLabel("Emlékeztető bekapcsolása")
                .setEmoji("✅")
                .setStyle(ButtonStyle.Success)
            ),
          ],
        });
      }
      notifyer.splice((id) => id == notifyer.findIndex(interaction.user.id), 1);
      interaction.reply("Sikeresen ki lettél véve az emlékeztető listából");
    } else if (interaction.customId === "back") {
      if (notifyer.includes(interaction.user.id)) {
        return interaction.reply({
          content: "Már benne vagy az emlékeztető listában",
          components: [
            new ActionRowBuilder().setComponents(
              new ButtonBuilder()
                .setCustomId("lma")
                .setLabel("Emlékeztető kikapcsolása")
                .setEmoji("⛔")
                .setStyle(ButtonStyle.Danger)
            ),
          ],
        });
      }
      notifyer.push(interaction.user.id);
      interaction.reply(
        "Sikeresen ki hozzá lettél adva az emlékeztető listához"
      );
    }
  }
});
