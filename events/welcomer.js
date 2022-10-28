const client = require("../index.js");
const { Client, Message, EmbedBuilder } = require("discord.js");

client.on("guildMemberAdd", async (member, message, client) => {
  user = member.user;

  const teszt = member.guild.channels.cache.find(
    (channel) => channel.id === "766950759697874996"
  );
  teszt.send({ content: ` + ${user}` });

  member.roles.add("831470459639300126");
});
