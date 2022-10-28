const { WebhookClient, Client, Message, EmbedBuilder } = require("discord.js");
const { ownerID } = require("../../config.json");

module.exports = {
  name: "botinfo",
  aliases: ["bi"],
  timeout: 10,
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send(
        "Nincs jogod a parancs használatához! <a:no:833364293416255518>"
      );
    }

    const wc = new WebhookClient({
      id: "1012109837078896722",
      token:
        "yPn3ngHdqQ_saEM51Oi_9OgKLAb5kfiV96a3AiEdGnNJpE9l18pTDHew_hZ5HlXNE0DV",
    });

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle("PanicNetwork Bot Infó")
      .setDescription(
        "<a:ny:1000905028481077298> Javaslatküldés: `*ötlet` `<üzenet>` \n<a:ny:1000905028481077298> Piac eladás: `*sell` `<üzenet>` \n<a:ny:1000905028481077298> Vásárlás ajánlat: `*buy` `<üzenet>` \n<a:ny:1000905028481077298>Szerver infó:  `*mc-info` `<üzenet>` \n<a:ny:1000905028481077298> A parancsokon van lassítás. `(500mp)`"
      )
      .setImage(
        "https://cdn.discordapp.com/attachments/754756596944470237/1002660412535361658/bot_info.png"
      )
      .setFooter({ text: "Jó játékot kíván a PanicNetwork csapata! 😊" });

    wc.send({
      //username : message.author.name,
      //avatarURL : message.author.displayAvatarURL({ dynamic : true }),
      embeds: [embed],
    });
  },
};
