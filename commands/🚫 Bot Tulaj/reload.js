const Discord = require("discord.js");
const glob = require("glob");
const { ownerID } = require("../../config.json");

module.exports = {
  name: "reload",
  aliases: ["rl"],
  timeout: 10,
  description: "Újratölti a bot parancsait.",
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send("Nincs jogod a parancs használatához!");
    }

    client.commands.sweep(() => true);
    glob(`${__dirname}/../**/*.js`, async (err, filePaths) => {
      if (err) console.log(err);
      filePaths.forEach((file) => {
        delete require.cache[require.resolve(file)];

        const pull = require(file);

        if (pull.name) {
          console.log(`${pull.name} újratöltve ✅`);
          client.commands.set(pull.name, pull);
        }

        if (pull.aliases && Array.isArray(pull.aliases)) {
          pull.aliases.forEach((alias) => {
            client.aliases.set(alias, pull.name);
          });
        }
      });
    });
    const embed = new Discord.EmbedBuilder()
      .setTitle("Parancsok újratöltve!")
      .setColor("Green")
      .setTimestamp()
      .setAuthor({
        name: message.author.username,
        iconURL: message.author.displayAvatarURL({ dynamic: true }),
      })
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      });

    message.channel.send({ embeds: [embed] });
  },
};
