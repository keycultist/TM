const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, 'bot.db'));

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS guild_config (
    guild_id TEXT PRIMARY KEY,
    universe_id TEXT NOT NULL,
    encrypted_key TEXT,
    nonce TEXT,
    configured_by TEXT NOT NULL,
    allowed_role_id TEXT,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )
`);

const saveStmt = db.prepare(`
  INSERT INTO guild_config
    (guild_id, universe_id, encrypted_key, nonce, configured_by, allowed_role_id, created_at, updated_at)
  VALUES
    (@guildId, @universeId, @encryptedKey, @nonce, @configuredBy, @allowedRoleId, @now, @now)
  ON CONFLICT(guild_id) DO UPDATE SET
    universe_id = excluded.universe_id,
    encrypted_key = excluded.encrypted_key,
    nonce = excluded.nonce,
    configured_by = excluded.configured_by,
    allowed_role_id = excluded.allowed_role_id,
    updated_at = excluded.updated_at
`);

function saveConfig({ guildId, universeId, encryptedKey = null, nonce = null, configuredBy, allowedRoleId = null }) {
  saveStmt.run({ guildId, universeId, encryptedKey, nonce, configuredBy, allowedRoleId, now: Date.now() });
}

const getStmt = db.prepare('SELECT * FROM guild_config WHERE guild_id = ?');

function getConfig(guildId) {
  return getStmt.get(guildId);
}

const deleteStmt = db.prepare('DELETE FROM guild_config WHERE guild_id = ?');

function deleteConfig(guildId) {
  return deleteStmt.run(guildId).changes > 0;
}

module.exports = { saveConfig, getConfig, deleteConfig };