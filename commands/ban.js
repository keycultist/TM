const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('ban').setDescription('Ban a player from the game').addStringOption(option => option.setName('player').setDescription('The player to ban').setRequired(true)).addStringOption(option => option.setName('reason').setDescription('The reason for the ban').setRequired(false)),

    async execute(interaction) {
        const player = interaction.options.getString('player');
        const reason = interaction.options.getString('reason') || 'No reason provided'; 
    }
}