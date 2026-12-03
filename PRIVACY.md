# Privacy Policy

**Last updated:** December 3, 2026

This policy explains what data T/M ("the bot", "we") stores, why, who it is shared with, and how you can have it deleted. It is written to match what the bot actually does. If the code and this document ever disagree, please open an issue at https://github.com/keycultist/TM/issues.

T/M is an open-source Discord bot that lets server moderators ban and unban players in their Roblox experience using Roblox's Open Cloud API.

## 1. Who is responsible for your data

The person or organization running this instance of the bot ("the host") is responsible for the data it stores. For the official hosted instance, that is Pleat. Contact: @KarmicCarmen on twitter.

If you self-host the bot from the source code, you are the host, and this policy describes the default behavior of the software only.

## 2. What data we store

**Per-server configuration (created when an admin runs `/setup`):**

- Discord server (guild) ID
- Roblox universe (experience) ID
- The Roblox Open Cloud API key, stored **encrypted**
- The Discord user ID of the admin who configured it
- The role(s) allowed to use moderation commands
- Timestamps of when the configuration was created or updated

**Moderation log (created when `/ban` or `/unban` is used):**

- The Discord user ID of the moderator who ran the command
- The Roblox username and Roblox user ID of the targeted player
- The reason provided
- The action (ban or unban) and a timestamp
- The Discord server ID it happened in

## 3. What data we do not store

- Your API key in plaintext. It is encrypted before it is saved.
- The content of Discord messages. The bot does not read or store messages; it only responds to slash commands and modal submissions.
- Information about server members who never interact with the bot.
- Payment information, email addresses, or passwords of any kind.

## 4. How we use your data

- The API key and universe ID are used only to send ban and unban requests to Roblox on behalf of your server.
- The moderation log exists so your moderators can review who took which action and why.
- Data is not used for advertising, profiling, analytics, or sold to anyone.

## 5. How your API key is protected

- Keys are encrypted at rest using AES-256-GCM with a unique nonce per encryption.
- The encryption master key is held in the host's environment configuration and is never committed to the repository.
- A key is decrypted only at the moment it is needed to make a Roblox request, and it is never written to logs or shown in Discord.
- Setup is done through a private modal, and replies containing configuration details are ephemeral (visible only to you).

**Important limitation:** encryption protects stored data from casual exposure, but the host necessarily controls the master key and the running bot. A host could, in principle, access stored keys, and a compromise of the host could expose them. If that level of trust is not acceptable for your community, self-host the bot instead.

## 6. Who we share data with

We do not sell or rent data. Data is disclosed only to the following services that are required for the bot to function:

- **Roblox:** when a ban or unban runs, the target's Roblox user ID, the reason, and your API key (as authentication) are sent to Roblox's Open Cloud API. Roblox's own privacy policy governs how they handle this.
- **Discord:** the bot operates through Discord, which processes the commands and interactions you send. Discord's privacy policy applies.
- **Hosting and infrastructure providers:** the bot's database and servers are run on Pallet, which stores the data described above on our behalf.

We may also disclose data if required to by law.

## 7. How long we keep data

- Server configuration is kept until an admin removes it or the bot is removed from the server (see below).
- Moderation log entries are kept for [RETENTION PERIOD, e.g. 12 months] or until the server's configuration is deleted, whichever comes first.
- Backups, if any, are deleted within 30 days of the primary data being deleted.

## 8. Your choices and how to delete your data

- **Remove your server's data:** a server admin can run `/setup remove` to permanently delete the stored API key, universe ID, role settings, and moderation log for that server.
- **Kicking the bot:** if the bot is removed from your server, its data is deleted within 30 days.
- **Revoke your API key:** you can also delete or regenerate your key in the Roblox Creator Hub at any time, which immediately stops the bot from acting on your experience, regardless of what we have stored.
- **Requests about a ban log entry:** if you are a player named in a log entry and want to ask about it, contact the moderators of the relevant server first, since they control that data. You may also contact us at @karmiccarmen on twitter.

## 9. Children

The bot is intended for use through Discord and Roblox, which have their own minimum age requirements. We do not knowingly collect data from children under the age Discord requires, and we do not direct the bot at children. If you believe such data has been stored, contact us and we will delete it.

## 10. Security incidents

If we become aware of a breach that exposes stored API keys, we will notify affected server admins as promptly as we can through [METHOD, e.g. a Discord announcement or direct message to the configuring admin] and advise them to rotate their Roblox keys.

## 11. Changes to this policy

We may update this policy as the bot changes. The "Last updated" date above will change, and significant changes will be announced in [CHANNEL / RELEASE NOTES]. Continued use of the bot after a change means you accept the updated policy.

## 12. Contact

Questions, concerns, or deletion requests: @karmiccarmen on twitter.

---

*This document is provided in good faith to describe the bot's behavior and is not legal advice. If you operate a public instance for many communities, consider having it reviewed for the laws that apply where you and your users are located.*