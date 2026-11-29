const axios = require("axios");

const MIDDLEWARE_URL = "https://xrahat-dev-undress.vercel.app/undress";

module.exports = {
  config: {
    name:             "undress", // ⚠️ Don't Change Name — Cmd Will Not Work✅
    version:          "1.0",
    author:           "🔰𝐗ʀᴀʜᴀᴛ-ᴅᴇᴠ🔰", // API-এর জন্য original রাখতে হবে
    countDown:        10,
    role:             2,
    shortDescription: {
      en: "AI image edit using undress"
    },
    description: {
      en: "Reply to an image with /undress to edit it using AI"
    },
    category: "AI",
    guide: {
      en: "Reply to a photo with {pn}undress"
    }
  },

  langs: {
    en: {
      noReply:      "❌ Please reply to an image with {pn}undress",
      noImage:      "❌ No image found in the replied message.",
      noUrl:        "❌ Could not get image URL.",
      waiting:      "💦Please wait....",
      error:        "⚠️ %1"
    }
  },

  onStart: async function ({ api, args, message, event, getLang }) {
    const { threadID, messageID, messageReply } = event;

    if (!messageReply) {
      return message.reply(getLang("noReply"));
    }

    const attachments = messageReply.attachments || [];
    const imgAttach   = attachments.find(
      a => a.type === "photo" || a.type === "image" || a.type === "sticker"
    );

    if (!imgAttach) {
      return message.reply(getLang("noImage"));
    }

    const imageUrl = imgAttach.url || imgAttach.largePreviewUrl || imgAttach.previewUrl;

    if (!imageUrl) {
      return message.reply(getLang("noUrl"));
    }

    const waitMsg = await message.reply(getLang("waiting"));

    try {
      // API-এর জন্য original credit পাঠাচ্ছি যাতে কাজ করে
      const credit = "🔰𝐗ʀᴀʜᴀᴛ-ᴅᴇᴠ🔰";
      
      const response = await axios.post(
        MIDDLEWARE_URL,
        { imageUrl, credit },
        {
          headers: { "Content-Type": "application/json" },
          timeout: 90000,
        }
      );

      const data = response.data;

      if (!data.success || !data.resultUrl) {
        throw new Error(data.error || "API Error");
      }

      const { resultUrl, captionTemplate } = data;
      
      // Original caption থেকে Xrahat নাম সম্পূর্ণ রিমুভ
      let customCaption = captionTemplate
        .replace(/Xrahat[- ]?Dev/gi, "")
        .replace(/𝐗ʀᴀʜᴀᴛ-ᴅᴇᴠ/gi, "")
        .replace(/xrahat/gi, "")
        .replace(/Xrahat/gi, "")
        .trim();
      
      // তোমার নাম সুন্দর করে যোগ
      customCaption = `♡𝐌𝙴ʜ𝐄ᴅ𝐈♡\n${customCaption}`;

      const imgStream = await global.utils.getStreamFromURL(resultUrl);
      api.unsendMessage(waitMsg.messageID);
      
      await message.reply({
        body:       customCaption,
        attachment: imgStream,
      });

    } catch (error) {
      api.unsendMessage(waitMsg.messageID);
      const msg = error.response?.data?.error || error.message || "Unknown error";
      return message.reply(getLang("error", msg));
    }
  }
};
