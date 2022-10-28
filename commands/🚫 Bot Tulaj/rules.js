const { WebhookClient, Client, Message, EmbedBuilder } = require("discord.js");
const { ownerID } = require("../../config.json");

module.exports = {
  name: "rules",
  timeout: 10,
  run: async (client, message, args) => {
    if (!ownerID.includes(message.author.id)) {
      return message.channel.send(
        "Nincs jogod a parancs használatához! <a:no:833364293416255518>"
      );
    }

    const wc = new WebhookClient({
      id: "1000880219533611042",
      token:
        "MbG9Bv7AYLO6SyxmySKvJdaXLheJ15hcDlK7K3RAmCQbh1ZmkSuLuBBCJpTHHQfA55N0",
    });

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle("Szabályzat 📜")
      .setURL("https://discord.com/guidelines")
      .setDescription(
        "❗・┃Tilos spamelni! (Flood) (Maximum 2x írj ki valamit) \n❗・┃Tilos mások szidalmazása! \n❗・┃Tilos másik szervert hirdetni! \n❗・┃Tilos az összes szerver elleni tevékenység pl. (ddos, botolás stb.) \n❗・┃Ne provokálj senkit se szóban, sem írásban! \n❗・┃Tilos ranggal visszaélni! \n❗・┃Tilos a 18+ -os kép/tartalom küldése bármilyen formában és bármely szobában! \n❗・┃Tilos a segédprogram használata! (Klikkelő, hack, stb.) \n❗・┃Vallási és identitási valamint politikai nézeteket mellőzzük a szerveren! \n❗・┃Az adminisztrátornak jogában áll a szabályzatban nem említett alpontok miatt büntetést kiszabni. \n❗・┃Tilos a bugok kihasználása! \n❗・┃Viselkedj kulturáltan és tiszteld a többi tagot! \n❗・┃Tilos a szerveren a rangok/jogok/bármi kéregetése! \n❗・┃Ne bíráskodj, kérd egy DC Staff segítségét! \n❗・┃A káromkodás nem tiltott, amíg ezzel meg nem sértesz másokat, viszont abban az esetben ha ez sért másokat, szankció jár érte!"
      )
      .addFields({
        name: "Kérjük a szobákat rendeltetésüknek megfelelően használd!\n\n⚠️・┃A SZABÁLYOK NEM ISMERETE NEM MENTESÍT A BÜNTETÉS ALÓL!",
        value: "Discord szabályzat: https://discord.com/guidelines",
      })
      .addFields({
        name: "A változás jogát fenntartjuk!",
        value: "play.panicnetwork.hu",
        inline: true,
      })
      .setImage(
        "https://cdn.discordapp.com/attachments/691340899220848690/1002516146634887249/szabalyok.png"
      )
      .setFooter({ text: "Jó játékot kíván a PanicNetwork csapata! 😊" });

    wc.send({
      //username : message.author.name,
      //avatarURL : message.author.displayAvatarURL({ dynamic : true }),
      embeds: [embed],
    });
  },
};
