const { config } = global.GoatBot;
const { writeFileSync } = require("fs-extra");

const OWNER = [
	"61594324973630",
	"" 
];

const makeStatus = (state) =>
	"╭───「 ᴍᴏᴜ sᴛᴀᴛᴜs 」───╮\n" +
	"          ♡ 𝐌𝙴ʜ𝐄ᴅ𝐈 𝐍𝐨𝐰  ♡\n" +
	`        🤡 𝐖𝐡𝐢𝐭𝐞𝐋𝐢𝐬𝐭 ‹ ${state} ›\n` +
	"         𝐀𝐯𝐚𝐢𝐥𝐚𝐛𝐥𝐞 𝐂𝐨𝐦𝐦𝐚𝐧𝐝𝐬\n" +
	"╰──────────────────╯";

module.exports = {
	config: {
		name: "wl",
		version: "2.0",
		author: "MR_FARHAN + SIYAM EDIT",
		countDown: 5,
		role: 2,
		longDescription: {
			en: "Manage whiteListIds"
		},
		category: "owner",
		guide: {
			en:
				"{pn} add <uid | @tag>\n" +
				"{pn} remove <uid | @tag>\n" +
				"{pn} list\n" +
				"{pn} on / off"
		}
	},

	langs: {
		en: {
			added: "✅ Added:\n%1",
			removed: "✅ Removed:\n%1",
			listAdmin: "👑 WhiteList Users:\n%1",
			missingIdAdd: "⚠️ Give ID or tag",
			missingIdRemove: "⚠️ Give ID or tag"
		}
	},

	onStart: async function ({ message, args, usersData, event, getLang }) {

		const senderID = event.senderID;

		const isOwner = OWNER.includes(senderID);
		const isAdmin = config.adminBot.includes(senderID);

		function hasAccess() {
			return isOwner || isAdmin;
		}

		switch (args[0]) {

			// ================= ADD =================
			case "add":
			case "-a": {

				if (!hasAccess())
					return message.reply("❌ Access Denied");

				if (!args[1]) return message.reply(getLang("missingIdAdd"));

				let uids = [];

				if (Object.keys(event.mentions).length > 0)
					uids = Object.keys(event.mentions);
				else if (event.messageReply)
					uids.push(event.messageReply.senderID);
				else
					uids = args.filter(arg => !isNaN(arg));

				const added = [];

				for (const uid of uids) {
					if (!config.whiteListMode.whiteListIds.includes(uid)) {
						config.whiteListMode.whiteListIds.push(uid);
						added.push(uid);
					}
				}

				writeFileSync(global.client.dirConfig, JSON.stringify(config, null, 2));

				const names = await Promise.all(
					added.map(uid => usersData.getName(uid).then(name => `• ${name} (${uid})`))
				);

				return message.reply(getLang("added", names.join("\n")));
			}

			// ================= REMOVE =================
			case "remove":
			case "-r": {

				if (!hasAccess())
					return message.reply("❌ Access Denied");

				if (!args[1]) return message.reply(getLang("missingIdRemove"));

				let uids = [];

				if (Object.keys(event.mentions).length > 0)
					uids = Object.keys(event.mentions);
				else
					uids = args.filter(arg => !isNaN(arg));

				const removed = [];

				for (const uid of uids) {
					if (config.whiteListMode.whiteListIds.includes(uid)) {
						config.whiteListMode.whiteListIds.splice(
							config.whiteListMode.whiteListIds.indexOf(uid),
							1
						);
						removed.push(uid);
					}
				}

				writeFileSync(global.client.dirConfig, JSON.stringify(config, null, 2));

				const names = await Promise.all(
					removed.map(uid => usersData.getName(uid).then(name => `• ${name} (${uid})`))
				);

				return message.reply(getLang("removed", names.join("\n")));
			}

			// ================= LIST =================
			case "list":
			case "-l": {

				if (!hasAccess())
					return message.reply("❌ Access Denied");

				const names = await Promise.all(
					config.whiteListMode.whiteListIds.map(uid =>
						usersData.getName(uid).then(name => `• ${name} (${uid})`)
					)
				);

				return message.reply(getLang("listAdmin", names.join("\n")));
			}

			// ================= ON =================
			case "on": {

				if (!hasAccess())
					return message.reply("❌ Access Denied");

				config.whiteListMode.enable = true;
				writeFileSync(global.client.dirConfig, JSON.stringify(config, null, 2));

				return message.reply(makeStatus("𝐎𝐍"));
			}

			// ================= OFF =================
			case "off": {

				if (!hasAccess())
					return message.reply("❌ Access Denied");

				config.whiteListMode.enable = false;
				writeFileSync(global.client.dirConfig, JSON.stringify(config, null, 2));

				return message.reply(makeStatus("𝐎𝐅𝐅"));
			}

			default:
				return message.SyntaxError();
		}
	}
};
