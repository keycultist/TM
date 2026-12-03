// load environment variables first
require('dotenv').config();

// imports
const fs = require('fs');
const path = require('path');
const { Client, Collection, Events, GatewayIntentBits, MessageFlags } = require('discord.js');

// client creation (slash commands only need the Guilds intent)
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
});

// load every command file from the commands folder
client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(commandsPath).filter(f => f.endsWith('.js'))) {
    const command = require(path.join(commandsPath, file));
    if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
    } else {
        console.warn(`Skipping ${file}: missing "data" or "execute".`);
    }
}

// event listener for when the bot is ready
client.once(Events.ClientReady, c => {
    console.log(`Logged in as ${c.user.tag}`);
});

// event listener for interactions (modals and slash commands)
client.on(Events.InteractionCreate, async interaction => {
    // 1. modal submissions
    if (interaction.isModalSubmit() && interaction.customId.startsWith('setup:')) {
        try {
            await client.commands.get('setup').handleModal(interaction);
        } catch (error) {
            console.error(error);
            if (!interaction.replied) {
                await interaction.reply({
                    content: 'Something went wrong saving your setup.',
                    flags: MessageFlags.Ephemeral,
                });
            }
        }
        return;
    }

    // 2. slash commands
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
        const reply = {
            content: 'Something went wrong running that command.',
            flags: MessageFlags.Ephemeral,
        };
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(reply);
        } else {
            await interaction.reply(reply);
        }
    }
});

// log in
client.login(process.env.DISCORD_TOKEN);