// imports
const { Client, GatewayIntentBits } = require('discord.js'); 
require('dotenv').config(); 

// client creation
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,  
        GatewayIntentBits.GuildMessages,  
        GatewayIntentBits.MessageContent
    ]
})

// event listener for when the bot is ready
client.once('ready', () => { 
  console.log(`Logged in as ${client.user.tag}`); 
}); 

