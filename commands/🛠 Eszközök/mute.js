const ms = require("ms");
const muteModel = require("../../models/mute");
const Discord = require("discord.js");
const { staffrID } = require("../../config.json");

module.exports = {
  name: "mute",
  timeout: 10,
  description: "Lenémít egy tagot egy bizonyos időre.",
  usage: "<@tag> <időtartam> [indok]",
  run: async (client, message, args) => {
    message.delete();
    const mentionedMember =
      message.mentions.members.first() ||
      message.guild.members.cache.get(args[0]);

    const msRegex = RegExp(/(\d+(s|m|h|w))/);
    let muteRole = message.guild.roles.cache.find((r) => r.name == "Némítva");

    if (
      !message.member.roles.cache.find((r) =>
        [
          "996756234709520436",
          "996756043352772709",
          "996754806989393992",
          "996521580245037056",
          "996754290234372146",
          "829638804591738881",
          "1036352472861638716",
        ].includes(r.id)
      )
    ) {
      return message.channel.send("Nincs jogod a parancs használatához!");
    } else if (
      !message.guild.members.me.permissions.has([
        PermissionsBitField.Flags.ManageRoles,
        PermissionsBitField.Flags.ManageChannels,
      ])
    ) {
      return message.channel.send(
        "**Nincs jogom rangokat és csatornákat kezelni!** <a:no:833364293416255518>"
      );
    } else if (!mentionedMember) {
      return message.channel.send(
        `**Meg kell említened egy tagot!** <a:no:833364293416255518>`
      );
    } else if (!msRegex.test(args[1])) {
      return message.channel.send(
        "**Ez nem egy érvényes összeg az idő megadásához.** <a:no:833364293416255518>"
      );
    }

    if (!muteRole) {
      muteRole = await message.guild.roles
        .create({
          name: "Némítva",
          color: "Red",
        })
        .catch((err) => console.log(err));
    }

    if (
      mentionedMember.roles.highest.potion >=
      message.guild.me.roles.highest.position
    ) {
      return message.channel.send(
        "**Nem némíthatom le ezt a tagot, mert a rangja magasabb mint nekem** <a:no:833364293416255518>"
      );
    } else if (muteRole.position >= message.guild.me.roles.highest.position) {
      return message.channel.send(
        "**Nem némíthatom le ezt a tagot, mert a `Némítva` rang, magasabban van mint az én rangom!** <a:no:833364293416255518>"
      );
    } else if (ms(msRegex.exec(args[1])[1]) > 2592000000) {
      return message.channel.send(
        "**Nem némíthatsz egy hónapnál nagyobb időtartamra!** <a:no:833364293416255518>"
      );
    }

    const isMuted = await muteModel.findOne({
      guildID: message.guild.id,
      memberID: mentionedMember.id,
    });

    if (isMuted) {
      return message.channel.send(
        "**Ez a tag már le van némítva.** <a:no:833364293416255518>"
      );
    }

    for (const channel of message.guild.channels.cache) {
      channel[1]
        .updateOverwrite(muteRole, {
          SEND_MESSAGES: false,
          CONNECT: false,
        })
        .catch((err) => console.log(err));
    }

    const noEveryone = mentionedMember.roles.cache.filter(
      (r) => r.name !== "@everyone"
    );

    await mentionedMember.roles
      .add(muteRole.id)
      .catch((err) => console.log(err));

    for (const role of noEveryone) {
      await mentionedMember.roles
        .remove(role[0])
        .catch((err) => console.log(err));
    }

    const muteDoc = new muteModel({
      guildID: message.guild.id,
      memberID: mentionedMember.id,
      length: Date.now() + ms(msRegex.exec(args[1])[1]),
      memberRoles: noEveryone.map((r) => r),
    });

    await muteDoc.save().catch((err) => console.log(err));

    let reason = args.slice(2).join(" ");
    if (!reason) {
      reason = "Nincs indok megadva";
    }

    const muteda = new Discord.EmbedBuilder()
      .setTitle("Le lettél némítva")
      .setColor("Red")
      .addField("Szerver", `${message.guild}`)
      .addField("Lenémított", `${message.member}`)
      .addField("Indok", `${reason ? `${reason}` : ""}`)
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      })
      .setTimestamp();

    mentionedMember.send({ embeds: [muteda] });

    const log = new Discord.EmbedBuilder()
      .setTitle("Új Némítás")
      .setColor("Red")
      .setTimestamp()
      .addField("Némítva", `${mentionedMember}`)
      .addField("Némította", `${message.member}`)
      .addField("Indok", `${reason ? `${reason}` : ""}`)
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
