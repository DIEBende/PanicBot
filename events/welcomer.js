const client = require("../index.js");
const { Client, Message, EmbedBuilder } = require("discord.js");

client.on("guildMemberAdd", async (member, message, client) => {
  user = member.user;

  const teszt = member.guild.channels.cache.find(
    (channel) => channel.id === "1011749225073234010"
  );
  teszt.send({ content: ` + ${user}` });

  member.roles.add("1006583141504405565");
});
