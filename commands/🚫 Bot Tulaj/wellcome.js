const { WebhookClient, Client, Message, EmbedBuilder } = require("discord.js");
const { ownerID } = require("../../config.json");

module.exports = {
  name: "wellcome",
  aliases: ["w"],
  timeout: 10,
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send(
        "Nincs jogod a parancs használatához! <a:no:833364293416255518>"
      );
    }
    const wc = new WebhookClient({
      id: "1012024543302402130",
      token:
        "ayAIvI_9cGpOYc9bA72rIXHnIHChWfHQGJI_h4VT4mOPbyxLnHX8PcYTW9q6WO477V5T",
    });

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle("Üdvözöl a PacicNetwork csapata!")
      .setDescription(
        " ***Üdvözlünk* a PanicNetwork hivatalos Discord szerverén!** \n Örülök, hogy Te is része lettél a közösségünknek! \n**Baloldalt** megtalálsz mindenféle szobákat, ahol tudsz chatelni, vagy akár beszélgetni is! \nReméljük te is igazán részese leszel a közösségünknek! \nHa bármi kérdésed van a Discord-dal kapcsolatban, vagy elakadtál valamiben, akkor nyiss egy hibajegyet! :cRedit_card: \n Viszont mielött elkezdenél játszani, olvasd el a szerver szabályzatát, amit megtalálsz a szabályok csatornában! :scroll: \nHa van ötleted a szerverrel kapcsolatban akkor hasznád \n***ötlet <üzenet>** parancsot! :bulb:"
      )
      .addFields({
        name: "Have fun!",
        value: "play.panicnetwork.hu",
        inline: true,
      })
      .setImage(
        "https://cdn.discordapp.com/attachments/691340899220848690/1002516146995601418/welcome.png"
      )
      .setFooter({ text: "Jó játékot kíván a PanicNetwork csapata! 😊" });

    wc.send({
      //username: message.author.name,
      //avatarURL : message.author.displayAvatarURL({ dynamic : true }),
      embeds: [embed],
    });
  },
};
