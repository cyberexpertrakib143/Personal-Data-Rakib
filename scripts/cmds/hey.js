const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");

// ═══════════════════════════════════════════════
// 📁 CACHE DIRECTORY
// ═══════════════════════════════════════════════

const cacheDir = path.join(
	__dirname,
	"cache",
	"hey_video"
);

fs.ensureDirSync(cacheDir);


// ═══════════════════════════════════════════════
// 🎬 HEY VIDEO LINKS
// ═══════════════════════════════════════════════

const videoLinks = [
	"https://files.catbox.moe/2rmh7j.mp4",
	"https://files.catbox.moe/xmtzoh.mp4",
	"https://files.catbox.moe/de73sk.mp4",
	"https://files.catbox.moe/10vo3r.mp4",
	"https://files.catbox.moe/18yhp7.mp4",
	"https://files.catbox.moe/1c3mym.mp4",
	"https://files.catbox.moe/887jhr.mp4"
];


// ═══════════════════════════════════════════════
// 🔒 ANTI DOUBLE TRIGGER
// ═══════════════════════════════════════════════

const running = new Set();


// ═══════════════════════════════════════════════
// ⏳ DELAY FUNCTION
// ═══════════════════════════════════════════════

function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}


// ═══════════════════════════════════════════════
// 🎥 DOWNLOAD / CACHE VIDEO
// ═══════════════════════════════════════════════

async function getVideo(url, index) {

	const filePath = path.join(
		cacheDir,
		`video${index}.mp4`
	);

	try {

		// ═══════════════════════════════════════
		// ⚡ USE EXISTING CACHE
		// ═══════════════════════════════════════

		if (
			fs.existsSync(filePath) &&
			fs.statSync(filePath).size > 10000
		) {
			return filePath;
		}


		// ═══════════════════════════════════════
		// 🗑️ REMOVE BROKEN CACHE
		// ═══════════════════════════════════════

		if (fs.existsSync(filePath)) {
			await fs.remove(filePath);
		}


		// ═══════════════════════════════════════
		// 📥 DOWNLOAD VIDEO
		// ═══════════════════════════════════════

		const response = await axios({
			url: url,
			method: "GET",
			responseType: "arraybuffer",

			timeout: 60000,

			maxRedirects: 5,

			maxContentLength:
				100 * 1024 * 1024,

			maxBodyLength:
				100 * 1024 * 1024,

			headers: {
				"User-Agent":
					"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",

				"Accept":
					"video/mp4,video/*,*/*"
			}
		});


		const buffer =
			Buffer.from(response.data);


		// ═══════════════════════════════════════
		// ❌ INVALID VIDEO CHECK
		// ═══════════════════════════════════════

		if (buffer.length < 10000) {
			throw new Error(
				"Video response is too small"
			);
		}


		// ═══════════════════════════════════════
		// 💾 SAVE CACHE
		// ═══════════════════════════════════════

		await fs.writeFile(
			filePath,
			buffer
		);


		console.log(
			`[HEY] ✅ Video ${index + 1} cached`
		);

		return filePath;

	} catch (error) {

		console.error(
			`[HEY] ❌ Video ${index + 1}:`,
			error.message
		);


		try {

			if (fs.existsSync(filePath)) {
				await fs.remove(filePath);
			}

		} catch {}

		return null;
	}
}


// ═══════════════════════════════════════════════
// 🤖 GOATBOT V2 MODULE
// ═══════════════════════════════════════════════

module.exports = {

	config: {

		name: "hey",

		version: "7.0.0",

		author: "EryXenX",

		countDown: 0,

		role: 2,

		category: "System",

		shortDescription:
			"Prefix দিলে welcome video পাঠায়",

		longDescription:
			"Prefix একা পাঠালে সুন্দর loading animation শেষে welcome video পাঠায়।",

		guide: {
			en: "{pn}"
		}
	},


	// ═══════════════════════════════════════════════
	// 🚀 ON START
	// ═══════════════════════════════════════════════

	onStart: async function () {},


	// ═══════════════════════════════════════════════
	// 💬 ON CHAT
	// ═══════════════════════════════════════════════

	onChat: async function ({
		api,
		event,
		message
	}) {

		const threadID =
			event.threadID;

		const body =
			event.body;


		// ═══════════════════════════════════════
		// 🛑 BASIC CHECK
		// ═══════════════════════════════════════

		if (!body) return;


		const config =
			global.GoatBot?.config;

		if (!config) return;


		const prefix =
			config.prefix;

		if (!prefix) return;


		// ═══════════════════════════════════════
		// 🎯 ONLY PREFIX
		// ═══════════════════════════════════════

		if (
			body.trim() !== prefix
		) {
			return;
		}


		// ═══════════════════════════════════════
		// 🔒 ANTI DOUBLE TRIGGER
		// ═══════════════════════════════════════

		if (
			running.has(threadID)
		) {
			return;
		}

		running.add(threadID);


		let loadingMessage = null;


		try {

			// ═══════════════════════════════════════
			// ✨ LOADING ANIMATION
			// একই message edit হবে
			// ═══════════════════════════════════════

			const loadingFrames = [

				"𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐇𝐞𝐲...\n▰▱▱▱▱▱▱▱▱▱ 10%",

				"𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐇𝐞𝐲...\n▰▰▰▱▱▱▱▱▱▱ 30%",

				"𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐇𝐞𝐲...\n▰▰▰▰▰▱▱▱▱▱ 50%",

				"𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐇𝐞𝐲...\n▰▰▰▰▰▰▰▱▱▱ 70%",

				"𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐇𝐞𝐲...\n▰▰▰▰▰▰▰▰▰▱ 90%",

				"𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐇𝐞𝐲...\n▰▰▰▰▰▰▰▰▰▰ 100%"
			];


			// ═══════════════════════════════════════
			// 📩 SEND ONE LOADING MESSAGE
			// ═══════════════════════════════════════

			try {

				loadingMessage =
					await message.reply(
						loadingFrames[0]
					);

			} catch (error) {

				console.error(
					"[HEY] Loading send error:",
					error.message
				);
			}


			// ═══════════════════════════════════════
			// 🔄 EDIT SAME LOADING MESSAGE
			// ═══════════════════════════════════════

			if (
				loadingMessage?.messageID
			) {

				for (
					let i = 1;
					i < loadingFrames.length;
					i++
				) {

					await sleep(700);

					try {

						await api.editMessage(
							loadingFrames[i],
							loadingMessage.messageID
						);

					} catch (error) {

						console.log(
							"[HEY] Loading edit error:",
							error.message
						);
					}
				}


				// 100% একটু দেখাবে
				await sleep(500);


				// ═════════════════════════════════
				// 🗑️ DELETE ONLY LOADING
				// ═════════════════════════════════

				try {

					await api.unsendMessage(
						loadingMessage.messageID
					);

				} catch {}

				loadingMessage = null;
			}


			// ═══════════════════════════════════════
			// 🎲 RANDOM VIDEO
			// ═══════════════════════════════════════

			const randomIndex =
				Math.floor(
					Math.random() *
					videoLinks.length
				);


			// ═══════════════════════════════════════
			// 📥 GET VIDEO
			// ═══════════════════════════════════════

			let videoPath =
				await getVideo(
					videoLinks[randomIndex],
					randomIndex
				);


			// ═══════════════════════════════════════
			// 🔄 FALLBACK
			// ═══════════════════════════════════════

			if (!videoPath) {

				for (
					let i = 0;
					i < videoLinks.length;
					i++
				) {

					if (
						i === randomIndex
					) {
						continue;
					}


					videoPath =
						await getVideo(
							videoLinks[i],
							i
						);


					if (videoPath) {
						break;
					}
				}
			}


			// ═══════════════════════════════════════
			// ❌ ALL VIDEO FAILED
			// ═══════════════════════════════════════

			if (!videoPath) {

				await message.reply(
					"❌ কোনো ভিডিও লোড করা সম্ভব হয়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।"
				);

				return;
			}


			// ═══════════════════════════════════════
			// 🌸 FINAL TEXT
			// ═══════════════════════════════════════

			const heyText =
 `╭━━━━━━━━━━━━━━━━━━━━━━╮
          🌸 𝗜 𝗠 ᴍᴏᴜ 🌸
  ╰━━━━━━━━━━━━━━━━━━━━━━╯

       ♡ 𝗔𝘀𝘀𝗮𝗹𝗮𝗺𝘂 • 𝗔𝗹𝗮𝗶𝗸𝘂𝗺 ♡

      𓊈𓊉 ══ ♡𝐌𝙴ʜ𝐄ᴅ𝐈♡ ══ 𓊈𓊉

       ꧁𓊈 𝕃𝕠𝕧𝕖𝕪 𝕄𝕠𝕦 𓊉꧂


        ➢𝐌𝙴ʜ𝐄ᴅ𝐈 𝐇𝐚𝐬𝐚𝐧`;


			// ═══════════════════════════════════════
			// 🎥 VIDEO STREAM
			// ═══════════════════════════════════════

			const videoStream =
				fs.createReadStream(
					videoPath
				);


			// ═══════════════════════════════════════
			// 💎 FINAL MESSAGE
			// ⭐ INFO COMMAND-এর মতো
			// TEXT + VIDEO = ONE REPLY
			// ═══════════════════════════════════════

			const finalMessage =
				await message.reply({

					body: heyText,

					attachment: videoStream

				});


			console.log(
				"[HEY] ✅ Text + video sent in one message"
			);


			// ═══════════════════════════════════════
			// 🗑️ AUTO DELETE AFTER 30 SECONDS
			// ═══════════════════════════════════════

			if (
				finalMessage?.messageID
			) {

				setTimeout(() => {

					api
						.unsendMessage(
							finalMessage.messageID
						)
						.catch(() => {});

				}, 30000);
			}


			return finalMessage;


		} catch (error) {

			console.error(
				"[HEY ERROR]",
				error.stack ||
				error.message ||
				error
			);


			// ═══════════════════════════════════════
			// 🗑️ REMOVE ONLY LOADING
			// ═══════════════════════════════════════

			if (
				loadingMessage?.messageID
			) {

				try {

					await api.unsendMessage(
						loadingMessage.messageID
					);

				} catch {}
			}


			// ═══════════════════════════════════════
			// ❌ ERROR
			// ═══════════════════════════════════════

			try {

				await message.reply(
					"❌ Hey command এ সমস্যা হয়েছে। আবার চেষ্টা করুন।"
				);

			} catch {}
		}


		// ═══════════════════════════════════════════
		// 🔓 UNLOCK
		// ═══════════════════════════════════════════

		finally {

			running.delete(
				threadID
			);
		}
	}
};
      
