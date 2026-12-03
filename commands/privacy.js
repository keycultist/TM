const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('privacy').setDescription('Check our privacy policy'),

    async execute(interaction) {
		await interaction.reply(
			`Hello! We take your privacy seriously. We do not collect any personal information from our users. The only data we collect is the information you provide to us voluntarily, such as your username and any messages you send to us.
We do not share your information with any third parties, and we do not use your information for any purpose other than to provide you with the services you request. You may read our updated Privacy Policy at any time by visiting our GitHub repository!`,
		);
    }
    
    
}