const {
    SlashCommandBuilder,
    PermissionFlagsBits,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder,
    MessageFlags,
} = require('discord.js');
const { encrypt } = require('../utils/encryption');
const { saveConfig } = require('../database/database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setup')
        .setDescription('Connect this server to your Roblox experience')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
        .setDMPermission(false)
        .addRoleOption(option =>
            option
                .setName('admin_role')
                .setDescription('The role allowed to use moderation commands')
                .setRequired(true),
        ),

    // step 1: the slash command opens a private modal
    async execute(interaction) {
        // runtime check, in addition to the default permission above
        if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
            return interaction.reply({
                content: 'You need the Manage Server permission to run setup.',
                flags: MessageFlags.Ephemeral,
            });
        }

        const role = interaction.options.getRole('admin_role');

        // the role id passed along and stuff
        const modal = new ModalBuilder()
            .setCustomId(`setup:${role.id}`)
            .setTitle('Connect your Roblox experience');

        const universeInput = new TextInputBuilder()
            .setCustomId('universe_id')
            .setLabel('Universe ID')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const keyInput = new TextInputBuilder()
            .setCustomId('api_key')
            .setLabel('Open Cloud API key')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder().addComponents(universeInput),
            new ActionRowBuilder().addComponents(keyInput),
        );

        await interaction.showModal(modal);
    },

    // handle modal when admin subs
    async handleModal(interaction) {
        if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
            return interaction.reply({
                content: 'You need the Manage Server permission to run setup.',
                flags: MessageFlags.Ephemeral,
            });
        }

        const roleId = interaction.customId.split(':')[1];
        const universeId = interaction.fields.getTextInputValue('universe_id').trim();
        const apiKey = interaction.fields.getTextInputValue('api_key').trim();

        if (!/^\d+$/.test(universeId)) {
            return interaction.reply({
                content: 'The universe ID should be numbers only. Please run /setup again.',
                flags: MessageFlags.Ephemeral,
            });
        }

        // TODO: validate the key with a harmless open cloud call before saving

        const { encryptedKey, nonce } = encrypt(apiKey);

        saveConfig({
            guildId: interaction.guildId,
            universeId,
            encryptedKey,
            nonce,
            configuredBy: interaction.user.id,
            allowedRoleId: roleId,
        });

        await interaction.reply({
            content: 'Setup saved. Your API key is stored encrypted.',
            flags: MessageFlags.Ephemeral,
        });
    },
};