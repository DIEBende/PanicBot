const { Client, Message, EmbedBuilder } = require("discord.js");
const Discord = require("discord.js");
let num = 0;
const buzi = function () {
  num += 1;
  return num;
};

module.exports = {
  name: "ticket",
  timeout: 10,
  /**
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   */
  run: async (client, message, args) => {
    const ch = message.guild.channels.cache.find(
      (ch) => ch.name === message.author.id
    );
    if (ch)
      return message.channel.send({ content: "Már van egy nyitott jegyed." });
    console.log(buzi);
    message.guild.channels
      .create({
        name: message.author.id,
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
        console.log(buzi);
        message.reply({
          content: `Megnyílt a jegyed, nyomj ide: <#${channel.id}>`,
        });
        channel.send({ content: `${message.author}, welcome to your ticket!` });
      });
    console.log(buzi);
  },
};
