const Discord = require("discord.js");
const fetch = require("node-fetch");
const {
  EmbedBuilder,
  Collection,
  Intents,
  GatewayIntentBits,
} = require("discord.js");
const fs = require("fs");
const ms = require("ms");
const mongoose = require("mongoose");
const db = require("quick.db");

const client = new Discord.Client({
  intents: [
    GatewayIntentBits.DirectMessageReactions,
    GatewayIntentBits.DirectMessageTyping,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.GuildBans,
    GatewayIntentBits.GuildEmojisAndStickers,
    GatewayIntentBits.GuildIntegrations,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildMessageTyping,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildScheduledEvents,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildWebhooks,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.MessageContent,
  ],
});

const Timeout = new Collection();

const { ownerID, mongo_url, prefix } = require("./config.json");

// Clientek ---------------------------------------------------------------

module.exports = client;
client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
client.TicketCategory = "1035218445660344381";

// Schema -----------------------------------------------------------------

client.ticketTranscript = mongoose.model(
  "transcripts",
  new mongoose.Schema({
    Channel: String,
    Content: Array,
  })
);

// Command Handler --------------------------------------------------------

client.categories = fs.readdirSync("./commands/");
["command"].forEach((handler) => {
  require(`./handlers/${handler}`)(client);
});

const modlogsSchema = require("./models/modlogs");
client.modlogs = async function ({ Embed }, messageCreate) {
  const data = await modlogsSchema.findOne({ Guild: messageCreate.guild.id });
  if (!data) return;

  const channel = messageCreate.guild.channels.cache.get(data.Channel);

  fetch(data.Webhook)
    .then((response) => response.json())
    .then((datus) => {
      if (!datus.id || !datus.token) return;
      let id = datus.id.toLocaleString();
      let token = datus.token.toLocaleString();

      const wc = new Discord.WebhookClient({ id: id, token: token });

      Embed.setFooter({
        text: `${client.user.username} Log`,
        iconURL: client.user.displayAvatarURL(),
      });
      wc.send({ embeds: [Embed] });
    });
};

fs.readdirSync("./events/").forEach((file) => {
  const events = fs
    .readdirSync("./events/")
    .filter((file) => file.endsWith(".js"));

  for (let file of events) {
    let pull = require(`./events/${file}`);
    if (pull.name) {
      client.events.set(pull.name, pull);
    } else {
      continue;
    }
  }
});

client.on("messageCreate", async (message) => {
  if (message.channel.parentId != "1035218445660344381") return;
  client.ticketTranscript.findOne(
    { Channel: message.channel.id },
    async (err, data) => {
      if (err) throw err;
      if (data) {
        data.Content.push(`${message.author.tag} : ${message.content}`);
      } else {
        data = new client.ticketTranscript({
          Channel: message.channel.id,
          Content: `${message.author.tag} : ${message.content}`,
        });
      }
      await data.save().catch((err) => console.log(err));
    }
  );
  console.log(`added "${message}"`);
});

client.login(process.env.BOT_TOKEN);
