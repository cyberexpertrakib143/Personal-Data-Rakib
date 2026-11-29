const fs = require("fs-extra");
const path = require("path");

module.exports = {
	config: {
		name: "restart",
		version: "1.3",
		author: "NTKhang",
		countDown: 5,
		role: 2,
		description: {
			vi: "Khởi động lại bot",
			en: "Restart bot"
		},
		category: "System",
		guide: {
			vi: "   {pn}: Khởi động lại bot",
			en: "   {pn}: Restart bot"
		}
	},

	langs: {
		vi: {
			restartting: "🔄 | Đang khởi động lại bot..."
		},
		en: {
			restartting: "⚡ 𓆩 𝐌𝐀𝐈𝐒𝐇𝐀 𓆪 ⚡\n   ▰▱▱ Restarting..."
		}
	},

	onLoad: function ({ api }) {
		const tmpDir = path.join(__dirname, "tmp");
		const pathFile = path.join(tmpDir, "restart.txt");

		fs.ensureDirSync(tmpDir);

		if (fs.existsSync(pathFile)) {
			const data = fs.readFileSync(pathFile, "utf-8").trim();
			const [tid, time] = data.split(" ");

			if (tid && time) {
				api.sendMessage(
					`╭━━━〔 ✅ MAisha SYSTEM 〕━━━╮\n` +
					`┃ 💚 Baby Bot Restarted!\n` +
					`┃ ⏰ Time: ${((Date.now() - Number(time)) / 1000).toFixed(2)}s\n` +
					`╰━━━━━━━━━━━━━━━━━━╯`,
					tid
				);
			}

			fs.removeSync(pathFile);
		}
	},

	onStart: async function ({ message, event, getLang, api }) {
		const tmpDir = path.join(__dirname, "tmp");
		const pathFile = path.join(tmpDir, "restart.txt");

		fs.ensureDirSync(tmpDir);

		fs.writeFileSync(
			pathFile,
			`${event.threadID} ${Date.now()}`,
			"utf-8"
		);

		const frames = [
			"⚡ 𓆩 𝐌𝐀𝐈𝐒𝐇𝐀 𓆪 ⚡\n   ▱▱▱ Restarting...",
			"⚡ 𓆩 𝐌𝐀𝐈𝐒𝐇𝐀 𓆪 ⚡\n   ▰▱▱ Restarting...",
			"⚡ 𓆩 𝐌𝐀𝐈𝐒𝐇𝐀 𓆪 ⚡\n   ▰▰▱ Restarting...",
			"⚡ 𓆩 𝐌𝐀𝐈𝐒𝐇𝐀 𓆪 ⚡\n   ▰▰▰ Restarting..."
		];

		try {
			await message.reply(frames[0]);

			// অ্যানিমেশন শেষ হওয়ার জন্য অপেক্ষা
			for (let i = 1; i < frames.length; i++) {
				await new Promise(resolve => setTimeout(resolve, 700));

				// Messenger bot-এর editMessage callback API
				await new Promise((resolve, reject) => {
					api.editMessage(
						frames[i],
						event.messageID,
						(err) => err ? reject(err) : resolve()
					);
				});
			}
		} catch (err) {
			console.error("Restart animation error:", err);
		}

		// অ্যানিমেশন শেষ হলে বট রিস্টার্ট হবে
		setTimeout(() => process.exit(2), 300);
	}
};
