const Discord = require("discord.js");
const { version } = require("discord.js");
const moment = require("moment");
const m = require("moment-duration-format");
let os = require("os");
let cpuStat = require("cpu-stat");
const ms = require("ms");
const prefix = require("../../config.json").prefix;
const { ownerID } = require("../../config.json");

module.exports = {
  name: "botinfo",
  timeout: 30 * 1000,
  description: "Információk a bot futtatási környezetről",
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send({
        content: "Nincs jogod a parancs használatához!",
      });
    }

    let cpuLol;
    cpuStat.usagePercent(function (err, percent, seconds) {
      if (err) {
        return console.log(err);
      }
      const duration = moment
        .duration(client.uptime)
        .format(" D [nap], H [óra], m [perc], s [másodperc]");
      const botinfo = new Discord.EmbedBuilder()
        .setAuthor({
          name: message.author.username,
          iconURL: message.author.displayAvatarURL({ dynamic: true }),
        })
        .setTitle("__**Státusz:**__")
        .setColor("Blue")
        .addFields(
          {
            name: "⏳ Ram használat",
            value: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(
              2
            )} / ${(os.totalmem() / 1024 / 1024).toFixed(2)} MB`,
            inline: true,
          },
          {
            name: "⌚️ Ébrenlét ",
            value: `${duration}`,
            inline: true,
          },
          {
            name: "👤 Felhasználók",
            value: `${client.users.cache.size}`,
            inline: true,
          },
          {
            name: "📚 Szerverek",
            value: `${client.guilds.cache.size}`,
            inline: true,
          },
          {
            name: "📁 Csatornák ",
            value: `${client.channels.cache.size}`,
            inline: true,
          },
          {
            name: "👾 Discord.js",
            value: `v${version}`,
            inline: true,
          },
          {
            name: "<:nodejs:833484225859682305> Node",
            value: `${process.version}`,
            inline: true,
          },
          {
            name: "<:processzor:833485446859194369> CPU",
            value: `\`\`\`md\n${os.cpus().map((i) => `${i.model}`)[0]}\`\`\``,
            inline: true,
          },
          {
            name: "<:processzor:833485446859194369> CPU használat",
            value: `\`${percent.toFixed(2)}%\``,
            inline: true,
          },
          {
            name: "🤖 Architektúra",
            value: `\`${os.arch()}\``,
            inline: true,
          },
          {
            name: "💻 Platform",
            value: `\`\`${os.platform()}\`\``,
            inline: true,
          },
          {
            name: "🔰 API Késleltetés",
            value: `${client.ws.ping}ms`,
            inline: true,
          },
          {
            name: "📎 Perfix",
            value: `\`${prefix}\``,
            inline: true,
          },
          {
            name: "👑 Fejlesztők",
            value: "Bende, Boldizsár",
            inline: true,
          }
        )
        .setTimestamp()
        .setFooter({
          text: client.user.username,
          iconURL: client.user.displayAvatarURL(),
        });
      message.channel.send({ embeds: [botinfo] });
    });
  },
};
