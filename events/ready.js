const client = require("../index");
const Discord = require("discord.js");
const { ActivityType } = require("discord.js");
const fs = require("fs");
const mongoose = require("mongoose");
const muteModel = require("../models/mute");
const db = require("quick.db");
const { ownerID, token, mongo_url, prefix } = require("../config");
const { notifyer } = require("../config.js");

client.on("ready", () => {
  console.log("          ");
  console.log(`Eventhandler ✅`);
  console.log("          ");

  setInterval(() => {
    client.user.setActivity(`play.panicnetwork.hu | ${prefix}help`, {
      type: ActivityType.Playing,
    });
  }, 1000);

  //logolja az infókat
  console.log(" Csatlakozás...");
  console.log(" Csatlakozva");
  console.log(" Indítás...");
  console.log(" Elindult.");
  console.log("               ");

  //csatlakozik a Mongo adatbázishoz
  mongoose
    .connect(mongo_url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(console.log("Mongo ✅"));

  // Mute szekció

  setInterval(async () => {
    for (const guild of client.guilds.cache) {
      const muteArray = await muteModel.find({
        guildID: guild[0],
      });

      for (const muteDoc of muteArray) {
        if (Date.now() >= Number(muteDoc.length)) {
          const guild = client.guilds.cache.get(muteDoc.guildID);
          const member = guild
            ? guild.members.cache.get(muteDoc.memberID)
            : null;
          const muteRole = guild
            ? guild.roles.cache.find((r) => r.name == "Némítva")
            : null;

          if (member) {
            await member.roles
              .remove(muteRole ? muteRole.id : "")
              .catch((err) => console.log(err));

            for (const role of muteDoc.memberRoles) {
              await member.roles.add(role).catch((err) => console.log(err));
            }
          }

          await muteDoc.deleteOne().catch((err) => console.log(err));
        }
      }
    }
  }, 5000);

  //express szekció
  const clientDetails = {
    guilds: client.guilds.cache.size,
    user: client.users.cache.size,
    channels: client.channels.cache.size,
  };

  const express = require("express");
  const app = express();

  app.get("/", (req, res) => {
    res.send("Main Page");
  });

  app.get("/info", (req, res) => {
    res.status(200).send(clientDetails);
  });

  app.listen();

  const ora = 17; //Az az ora ami alatt minden percben csinal valamit (jelenleg 5)

  setInterval(() => {
    if (
      new Date().getHours() === 16 &&
      new Date().getMinutes() === 59 &&
      new Date().getSeconds() === 59
    )
      notifyer = [
        "687401979903082587",
        "853592633489227776",
        "690107238185959424",
      ];
    if (new Date().getHours() === ora) {
      if (new Date().getSeconds() === 0) {
        /*console.log(
                  `Az idő ${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}` //ez a script kiirja a jelenlegi idot
              );
              console.log(notifyer);*/
        notifyer.forEach((id) => {
          client.users.cache
            .find((usr) => usr.id == id)
            .send({
              content: "<@" + id + ">",
              components: [
                new Discord.ActionRowBuilder().setComponents(
                  new Discord.ButtonBuilder()
                    .setCustomId("lma")
                    .setLabel("Emlékeztető kikapcsolása")
                    .setEmoji("⛔")
                    .setStyle(Discord.ButtonStyle.Danger)
                ),
              ],
            });
        });
      }
    }
  }, 1000);
});
