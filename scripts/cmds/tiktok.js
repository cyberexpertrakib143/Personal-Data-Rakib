const axios = require("axios");
const fs = require("fs");
const path = require("path");

module.exports = {
  config: {
    name: "tiktok",
    aliases: ["tt"],
    version: "1.4",
    author: "𝐌𝙴ʜ𝐄ᴅ𝐈",
    role: 0,
    shortDescription: "Fetch a TikTok video",
    longDescription: "Search TikTok and send video",
    category: "media",
  },

  onStart: async function ({ message, args }) {
    return this.run({ message, args });
  },

  onChat: async function ({ message, args, event }) {
    const body = (event.body || "").toLowerCase();
    if (!body.startsWith("tt ") && !body.startsWith("tiktok ")) return;
    args = body.split(" ").slice(1);
    return this.run({ message, args });
  },

  run: async function ({ message, args }) {
    try {
      const query = args.join(" ").trim();
      if (!query) return message.reply("⚠️ Please enter a search keyword!");

      await message.reply(`🔍 Searching for *${query}*...`);

      const apiUrl = `https://azadx69x-all-apis-top.vercel.app/api/tiktok?query=${encodeURIComponent(query)}`;
      const { data } = await axios.get(apiUrl);

      if (!data?.data || !data.data.length) {
        return message.reply("❌ No video found!");
      }

      const videos = data.data.slice(0, 10);
      const video = videos[Math.floor(Math.random() * videos.length)];

      const videoUrl = video.video_url.replace(/^\[|\]$/g, "");
      const filePath = path.join(__dirname, `tiktok_${Date.now()}.mp4`);
      const writer = fs.createWriteStream(filePath);
      const response = await axios({
        url: videoUrl,
        method: "GET",
        responseType: "stream",
      });
      response.data.pipe(writer);

      writer.on("finish", async () => {
        const bodyMsg = `🤡 𝐇𝐞𝐫𝐞 𝐃𝐨𝐰𝐧𝐥𝐨𝐚𝐝𝐞𝐝 𝐕𝐢𝐝𝐞𝐨
𓆩♡𓆪 𝐄𝐧𝐣𝐨𝐲 𝐖𝐚𝐭𝐜𝐡𝐢𝐧𝐠 𓆩♡𓆪
𝗢𝘄𝗻𝗲𝗿 ♡𝐌𝙴ʜ𝐄ᴅ𝐈♡`;

        await message.reply({
          body: bodyMsg,
          attachment: fs.createReadStream(filePath),
        });

        fs.unlinkSync(filePath);
      });

      writer.on("error", () => message.reply("❌ Error downloading video!"));
    } catch (err) {
      console.error("TikTok error:", err);
      return message.reply("❌ API error. Please try again later.");
    }
  },
};
