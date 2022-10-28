const {
  Client,
  Message,
  EmbedBuilder,
  AttachmentBuilder,
} = require("discord.js");
const fs = require("fs");

module.exports = {
  name: "close",
  /**
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   */
  run: async (client, message, args) => {
    if (message.channel.parentId !== "1035218445660344381")
      return message.channel.send({ content: "Csak egy jegyben hasznalhatod" });
    const transcriptChannel = message.guild.channels.cache.get(
      "1035283651845423184"
    );
    let num = 10;
    const msg = await message.channel.send("Törlés " + num + "mp múlva");
    const interval = setInterval(() => {
      num -= 1;
      if (num == 0) {
        try {
          message.channel.delete().then(async (ch) => {
            client.ticketTranscript.findOne(
              { Channel: ch.id },
              async (err, data) => {
                if (err) throw err;
                if (data) {
                  fs.writeFileSync(
                    `../${ch.id}.txt`,
                    data.Content.join("\n\n")
                  );
                  transcriptChannel.send(
                    `${
                      message.guild.members.cache.get(ch.name).user.username
                    } be lett zarva`
                  );
                  await transcriptChannel.send({
                    files: [
                      new AttachmentBuilder(
                        fs.createReadStream(`../${ch.id}.txt`)
                      ),
                    ],
                  });
                  client.ticketTranscript.findOneAndDelete({ Channel: ch.id });
                }
              }
            );
          });
        } catch (err) {}
      } else if (num < 0) {
        clearInterval(interval);
      } else {
        msg.edit("Törlés " + num + "mp múlva");
      }
    }, 1000);
  },
};
