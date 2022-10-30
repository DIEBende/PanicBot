const { Client, Message, EmbedBuilder } = require("discord.js");
const Schema = require("../../models/modlogs");

module.exports = {
  name: "log",
  usage: "set/remove [#csatorna]",
  timeout: 1000,
  description: "Beállítja, hogy hova küldje az logokat.",
  run: async (client, message, args) => {
    if (args[0] === "set") {
      if (
        !message.member.permissions.has(PermissionsBitField.Flags.Administrator)
      )
        return;

      const channel = message.mentions.channels.first() || message.channel;

      channel
        .createWebhook("Panic Bot Log", {
          avatar: client.user.displayAvatarURL(),
        })
        .then((webhook) => {
          Schema.findOne({ Guild: message.guild.id }, async (err, data) => {
            if (data) {
              data.delete();
            }
            new Schema({
              Guild: message.guild.id,
              Channel: channel.id,
              Webhook: webhook.url,
            }).save();
          });
        });

      message.channel.send({
        content: `${channel} Be lett állítva log szobának.`,
      });
    }

    if (args[0] === "remove") {
      if (
        !message.member.permissions.has(PermissionsBitField.Flags.Administrator)
      )
        return;

      const channel = message.mentions.channels.first() || message.channel;

      Schema.findOne({ Guild: message.guild.id }, async (err, data) => {
        if (data) data.delete();
        if (!data)
          return message.channel.send("A szervernek nincs log csatornája!");
        message.channel.send({
          content: `${channel} Mostantól nem log szoba.`,
        });
      });
    }

    if (!args[0]) {
      return message.channel.send({
        content:
          "Kérlek add meg, hogy be szeretnéd állítani, vagy törölni szeretnéd a szerver log csatornáját!\nHasználat: `-log set [#csatorna]` vagy `-log remove`",
      });
    }
  },
};
