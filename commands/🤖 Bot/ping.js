const { EmbedBuilder } = require("discord.js");
module.exports = {
  name: "ping",
  description: "Megmutatja bot pingjét.",
  run: async (client, message, args) => {
    const msg = await message.channel.send(`📄 Adat lekérése...`);
    const embed = new EmbedBuilder()
      .setTitle("Ping:")
      .setColor("Red")
      .addFields(
        {
          name: "🤖 Bot Pingje",
          value: `${client.ws.ping}ms`,
        },
        {
          name: ":pencil2: Szerkestés Pingje",
          value: `${Math.floor(msg.createdAt - message.createdAt)}ms`,
        }
      );
    await message.channel.send({ embeds: [embed] });
    msg.delete();
    console.log(
      `[PING] ${message.author.tag} lekérte a bot pingjét, ami akkor ${client.ws.ping}ms volt.`
    );
  },
};
