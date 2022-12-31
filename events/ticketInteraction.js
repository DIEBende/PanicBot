const client = require("../index");
const {
  Client,
  Message,
  EmbedBuilder,
  ActionRowBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  InteractionType,
} = require("discord.js");
const Discord = require("discord.js");

client.on("interactionCreate", async (interaction) => {
  if (interaction.isButton()) {
    if (interaction.customId === "cancel") {
      client.commands.get("close").run(client, interaction.message, [], {
        interaction: interaction,
        reason: "Nincs indok megadva",
      });
    }

    if (interaction.customId === "cancelreason") {
      await interaction.showModal(
        new ModalBuilder()
          .setCustomId("cancelreasonmodal")
          .setTitle("Jegy lezárás indok")
          .setComponents(
            new ActionRowBuilder().setComponents(
              new TextInputBuilder()
                .setCustomId("cancelreasontext")
                .setLabel("Indok")
                .setStyle(TextInputStyle.Paragraph)
                .setRequired(true)
                .setMinLength(10)
                .setMaxLength(150)
            )
          )
      );
      const filter = (int) =>
        int.type === InteractionType.ModalSubmit &&
        int.customId == "cancelreasonmodal" &&
        int.user.id == interaction.user.id;
      const awaitmodal = await interaction.awaitModalSubmit({ time: 120000 });
      /*awaitmodal.reply({
        content: awaitmodal.fields.getTextInputValue("cancelreasontext"),
        ephemeral: true,
      });*/
      client.commands.get("close").run(client, interaction.message, [], {
        interaction: awaitmodal,
        reason: awaitmodal.fields.getTextInputValue("cancelreasontext"),
      });
    }
    if (interaction.isButton()) {
      if (interaction.customId === "agree") {
        client.commands
          .get("open")
          .run(client, interaction.message, [], interaction);
      }
    }
  }
});
