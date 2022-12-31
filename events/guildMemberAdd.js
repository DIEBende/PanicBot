const client = require("../index");
const Discord = require("discord.js");
const fs = require("fs");
const mongoose = require("mongoose");
const muteModel = require("../models/mute");
const db = require("quick.db");
const { ownerID, token, mongo_url, prefix } = require("../config.js");

client.on("guildMemberAdd", async (member) => {
  const muteDoc = await muteModel.findOne({
    guildID: member.guild.id,
    memberID: member.id,
  });

  if (muteDoc) {
    const muteRole = member.guild.roles.cache.find((r) => r.name == "Némítva");

    if (muteRole)
      member.roles.add(muteRole.id).catch((err) => console.log(err));

    muteDoc.memberRoles = [];

    await muteDoc.save().catch((err) => console.log(err));
  }
});
