const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('setup').setDescription('Set up the bot').addStringOption(option => option.setName('API_KEY').setDescription('The API key for the bot').setRequired(true)).addRoleOption(option => option.setName('admin_role').setDescription('The role to assign as admin').setRequired(true)),

    async execute(interaction) {
        const api_key = interaction.options.getString('API_KEY');
        const admin_role = interaction.options.getRole('admin_role');
    }
    
    
}