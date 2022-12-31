const {
  Client,
  Message,
  EmbedBuilder,
  AttachmentBuilder,
  ButtonInteraction,
} = require("discord.js");
const fs = require("fs");

module.exports = {
  name: "close",
  /**
   * @param {Client} client
   * @param {Message} message
   * @param {String[]} args
   * @param {{interaction: ButtonInteraction, reason: String}} interactionInfos
   */
  run: async (client, message, args, interactionInfos) => {
    if (message.channel.parentId !== "1035218445660344381")
      return message.channel.send({ content: "Csak egy jegyben hasznalhatod" });
    const transcriptChannel = message.guild.channels.cache.get(
      "1035283651845423184"
    );
    let closer;
    if (interactionInfos) {
      closer = interactionInfos.interaction.member.id;
    } else {
      closer = message.author.id;
    }
    let num = 5;
    let msg;
    if (interactionInfos) {
      msg = await interactionInfos.interaction.reply({
        content: "Törlés " + num + "mp múlva",
      });
    } else {
      msg = await message.channel.send("Törlés " + num + "mp múlva");
    }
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
                  await transcriptChannel.send({
                    embeds: [
                      new EmbedBuilder()
                        .setTitle("Bezárt jegy")
                        .setColor("Blue")
                        .setFields(
                          {
                            name: "Megnyitotta:",
                            value: `<@${ch.name}>`,
                          },
                          {
                            name: "Lezárta:",
                            value: `<@${closer}>`,
                          },
                          {
                            name: "Indok",
                            value: interactionInfos.reason,
                          }
                        ),
                    ],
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
        if (interactionInfos) {
          interactionInfos.interaction.editReply("Törlés " + num + "mp múlva");
        } else {
          msg.edit("Törlés " + num + "mp múlva");
        }
      }
    }, 1000);
  },
};
