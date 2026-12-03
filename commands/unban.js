const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('unban').setDescription('Unban a player from the game').addStringOption(option => option.setName('player').setDescription('The player to unban').setRequired(true)),

    async execute(interaction) {
        const player = interaction.options.getString('player');
    }
}