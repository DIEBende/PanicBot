const client = require("../index");
const { Discord, Collection } = require("discord.js");
const fs = require("fs");
const mongoose = require("mongoose");
const db = require("quick.db");
const { ownerID, token, mongo_url, prefix } = require("../config.json");
const Timeout = new Collection();
const ms = require("ms");

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(prefix)) return;
  if (!message.guild)
    return message.channel.send("A parancsok nem használhatók **Privátban**!");
  if (!message.member)
    message.member = await message.guild.fetchMember(message);
  const args = message.content.slice(prefix.length).trim().split(/ +/g);
  const cmd = args.shift().toLowerCase();
  if (cmd.length == 0) return;
  let command = client.commands.get(cmd);
  if (!command) command = client.commands.get(client.aliases.get(cmd));
  if (command) {
    if (command.timeout) {
      if (Timeout.has(`${command.name}${message.author.id}`))
        return message.channel.send(
          `Nem tudod a parancsot hasznáni eddig: \`${ms(
            Timeout.get(`${command.name}${message.author.id}`) - Date.now(),
            { long: true }
          )}\``
        );
      command.run(client, message, args);
      Timeout.set(
        `${command.name}${message.author.id}`,
        Date.now() + command.timeout
      );
      setTimeout(() => {
        Timeout.delete(`${command.name}${message.author.id}`);
      }, command.timeout);
    } else {
      command.run(client, message, args);
    }
  }
});
//command.run(client, message, args)
