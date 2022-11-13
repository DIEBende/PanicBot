const ms = require("ms");
const muteModel = require("../../models/mute");
const Discord = require("discord.js");

module.exports = {
  name: "unmute",
  description: "Tag némításának feloldása.",
  usage: "<@tag>",
  timeout: 10,
  run: async (client, message, args) => {
    message.delete();
    const mentionedMember =
      message.mentions.members.first() ||
      message.guild.members.cache.get(args[0]);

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
      return message.channel.send("Nincs jogom rangokat kezelni!");
    } else if (!mentionedMember) {
      return message.channel.send(`Meg kell említened egy tagot!`);
    }

    if (!muteRole) {
      return message.channel.send(
        "Ennek a szervernek nincsen `Némítva` rangja, ami akkor lesz generálva, ha valaki le lesz némítva! <a:no:833364293416255518>"
      );
    }

    const muteDoc = await muteModel.findOne({
      guildID: message.guild.id,
      memberID: mentionedMember.id,
    });

    if (!muteDoc) {
      return message.channel.send("Ez a tag nincs lenémítva.");
    }

    await mentionedMember.roles
      .remove(muteRole.id)
      .catch((err) => console.log(err));

    for (const role of muteDoc.memberRoles) {
      await mentionedMember.roles.add(role).catch((err) => console.log(err));
    }

    await muteDoc.deleteOne();

    const muteda = new Discord.EmbedBuilder()
      .setTitle("A némításod fel lett oldva")
      .setColor("Green")
      .addField("Szerver", `${message.guild}`)
      .addField("Feloldott", `${message.member}`)
      .setFooter({
        text: client.user.username,
        iconURL: client.user.displayAvatarURL(),
      })
      .setTimestamp();

    mentionedMember.send({ embeds: [muteda] });

    const log = new Discord.EmbedBuilder()
      .setTitle("Némítás Feloldás")
      .setColor("Green")
      .setTimestamp()
      .addField("Feloldott", `${mentionedMember}`)
      .addField("Feloldotta", `${message.member}`)
      .setThumbnail(
        mentionedMember.user.displayAvatarURL({ dynamic: true, size: 512 })
      );
  },
};
