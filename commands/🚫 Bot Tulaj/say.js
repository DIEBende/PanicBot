const { ownerID } = require('../../config.json')
const Discord = require('discord.js')
const fetch = require('node-fetch')

module.exports = {
    name: 'say',
    usage: '<üzenet>',
    timeout : 10,
    category: 'Tulaj',
    description: 'Elküld a bot egy megadott üzenetet.',
    run : (client, message, args) => {
        if (!ownerID.includes(message.author.id)) {
            return message.channel.send({ content : 'Nincs jogod a parancs használatához! <a:no:833364293416255518>'})
        }

        message.delete()
        const command = args.slice(0).join(' ')

        if(!command) return message.channel.send({ content : 'Meg kell adnod egy üzenetet.'})

        message.channel.send(command)

        
    }
}