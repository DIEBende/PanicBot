const userReg = RegExp(/<@!?(\d+)>/);
const Discord = require("discord.js");

module.exports = {
  name: "ban",
  timeout: 10,
  description: "Kitilt egy embert a szerverről.",
  usage: "<@tag> [indok]",
  run: async (client, message, args) => {
    const userID = userReg.test(args[0]) ? userReg.exec(args[0])[1] : args[0];
    const mentionedUser = await message.client.users
      .fetch(userID)
      .catch(() => null);

    if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
      return message.channel.send({
        content:
          "**Nincs jogod a parancs használatához!** <a:no:833364293416255518>",
      });
    } else if (
      !message.guild.members.guild.members.me.permissions.has(
        PermissionsBitField.Flags.BanMembers
      )
    ) {
      return message.channel.send({
        content: "**Nincs jogom tagokat kitiltani!** <a:no:833364293416255518>",
      });
    } else if (!mentionedUser) {
      return message.channel.send({
        content: `**Meg kell említened egy tagot!** <a:no:833364293416255518>`,
      });
    }

    const member = message.guild.members.cache.get(args[0]);
    const allBans = await message.guild.bans.fetch();

    if (allBans.get(mentionedUser.id)) {
      return message.channel.send({
        content:
          "**Ez a felhasználó már ki van tiltva a szerverről!** <a:no:833364293416255518>",
      });
    }

    const mentionedMember = message.guild.members.cache.get(mentionedUser.id);

    if (mentionedMember) {
      const mentionedPosition = mentionedMember.roles.highest.position;
      const memberPosition = message.member.roles.highest.position;
      const botPosition = message.guild.me.roles.highest.position;

      if (memberPosition <= mentionedPosition) {
        return message.channel.send({
          content:
            "**Nincs jogod ezt a tagot kirúgni, mert a rangja magasabban van mint a tiéd!** <a:no:833364293416255518>",
        });
      } else if (botPosition <= mentionedPosition) {
        return message.channel.send({
          content:
            "**Nincs jogom ezt a tagot kirúgni, mert a rangja magasabban van mint az enyém!** <a:no:833364293416255518>",
        });
      }
    }

    let reason = args.slice(1).join(" ");
    if (!reason) {
      reason = "Nincs indok megadva";
    }

    const banneda = new Discord.EmbedBuilder()
      .setTitle("Ki lettél tiltva!")
      .setColor("Red")
      .addField("Szerver", `${message.guild}`)
      .addField("Kirúgott", `${message.member}`)
      .addField("Indok", `${reason ? `${reason}` : ""}`)
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      })
      .setTimestamp();

    await mentionedMember.send({ embeds: [banneda] });

    await message.guild.members.ban(mentionedUser.id, { reason: reason });

    const log = new Discord.EmbedBuilder()
      .setTitle("Új Kitiltás")
      .setColor("Red")
      .setTimestamp()
      .addFields(
        {
          name: "Kitiltva",
          value: `${mentionedMember}`,
        },
        {
          name: "Kitiltotta",
          value: `${message.member}`,
        },
        {
          name: "Indok",
          value: `${reason ? reason : ""}`,
        }
      )
      .setThumbnail(
        mentionedMember.user.displayAvatarURL({ dynamic: true, size: 512 })
      );

    client.modlogs(
      {
        Embed: log,
      },
      message
    );
  },
};
