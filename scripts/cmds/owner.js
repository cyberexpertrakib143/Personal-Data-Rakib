const fs = require("fs-extra");

// ═══════════════════════════════════════════════
// ⏳ DELAY FUNCTION
// ═══════════════════════════════════════════════

const sleep = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));


// ═══════════════════════════════════════════════
// 👑 OWNER COMMAND
// ═══════════════════════════════════════════════

module.exports = {

  config: {

    name: "owner",

    version: "2.0.0",

    author: "Mᴏʜᴀᴍᴍᴀᴅ Aᴋᴀsʜ",

    role: 2,

    countDown: 20,

    shortDescription: {
      en: "Owner information with video"
    },

    longDescription: {
      en: "Show owner information with loading animation and video"
    },

    category: "Information",

    guide: {
      en: "{pn}"
    }
  },


  // ═══════════════════════════════════════════════
  // 🚀 ON START
  // ═══════════════════════════════════════════════

  onStart: async function ({
    message,
    event,
    api
  }) {

    let loadingMessage = null;

    try {

      // ═══════════════════════════════════════════
      // ✨ LOADING ANIMATION
      // ═══════════════════════════════════════════

      const loadingFrames = [

        "𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐎𝐰𝐧𝐞𝐫...\n▰▱▱▱▱▱▱▱▱▱ 10%",

        "𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐎𝐰𝐧𝐞𝐫...\n▰▰▰▱▱▱▱▱▱▱ 30%",

        "𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐎𝐰𝐧𝐞𝐫...\n▰▰▰▰▰▱▱▱▱▱ 50%",

        "𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐎𝐰𝐧𝐞𝐫...\n▰▰▰▰▰▰▰▱▱▱ 70%",

        "𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐎𝐰𝐧𝐞𝐫...\n▰▰▰▰▰▰▰▰▰▱ 90%",

        "𝐋𝐨𝐚𝐝𝐢𝐧𝐠 𝐎𝐰𝐧𝐞𝐫...\n▰▰▰▰▰▰▰▰▰▰ 100%"
      ];


      // ═══════════════════════════════════════════
      // 📩 SEND LOADING MESSAGE
      // ═══════════════════════════════════════════

      loadingMessage =
        await message.reply(
          loadingFrames[0]
        );


      // ═══════════════════════════════════════════
      // 🔄 EDIT SAME LOADING MESSAGE
      // ═══════════════════════════════════════════

      if (loadingMessage?.messageID) {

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
              "[OWNER] Loading edit error:",
              error.message
            );
          }
        }


        // 100% একটু দেখাবে
        await sleep(500);


        // ═════════════════════════════════════════
        // 🗑️ DELETE ONLY LOADING MESSAGE
        // ═════════════════════════════════════════

        try {

          await api.unsendMessage(
            loadingMessage.messageID
          );

        } catch (error) {

          console.log(
            "[OWNER] Loading remove error:",
            error.message
          );
        }

        loadingMessage = null;
      }


      // ═══════════════════════════════════════════
      // 👑 OWNER TEXT
      // ═══════════════════════════════════════════

      const ownerText =
`╭─ 👑 Oᴡɴᴇʀ Iɴғᴏ 👑 ─╮
│ 👤 Nᴀᴍᴇ       : ᴍᴇʜᴇᴅɪ ᴋʜᴀɴ
│ 🧸 Nɪᴄᴋ       : ᴍᴀɪsʜᴀ
│ 🎂 Aɢᴇ        : 𝟐𝟐
│ 💘 Rᴇʟᴀᴛɪᴏɴ : 𝐒𝐢𝐧𝐠𝐥𝐞
│ 🎓 Pʀᴏғᴇssɪᴏɴ : 𝐒𝐭𝐮ᴅ𝐞𝐧𝐭
│ 📚 Eᴅᴜᴜᴜ𝐂ᴀᴛɪᴏɴ : 𝐈𝐧𝐭𝐞𝐫 𝟐𝐧𝐝 𝐘ᴇᴀʀ
│ 🏡 Lᴏᴄᴀᴛɪᴏɴ : 𝐃𝐡𝐚𝐤𝐚 - 𝐆𝐚𝐳𝐢𝐩𝐮𝐫
├─ 🔗 Cᴏɴᴛᴀᴄᴛ ─╮
│ 📘 Facebook  : 𝐰𝐰𝐰:/𝐌𝐞𝐡𝐞𝐝𝐢.𝐂𝐡𝐨𝐰𝐝𝐡𝐮𝐫𝐲
│ 💬 Messenger : 𝐅𝐚𝐜𝐞𝐛𝐨𝐨𝐤:/𝐌𝐞𝐡𝐞𝐝𝐢.𝐊𝐡𝐚𝐧
│ 📞 WhatsApp  : 𝐰𝐡𝐚𝐭:/𝟎𝟏𝟒𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟑𝟏
╰────────────────╯`;


      // ═══════════════════════════════════════════
      // 🎥 VIDEO
      // ═══════════════════════════════════════════

      const videoLink =
        "https://files.catbox.moe/5a1a1n.mp4";


      // ═══════════════════════════════════════════
      // 📥 GET VIDEO STREAM
      // ═══════════════════════════════════════════

      const videoStream =
        await global.utils.getStreamFromURL(
          videoLink
        );


      // ═══════════════════════════════════════════
      // 💎 TEXT + VIDEO
      // ═══════════════════════════════════════════

      const finalMessage =
        await message.reply({

          body: ownerText,

          attachment: videoStream

        });


      // ═══════════════════════════════════════════
      // 🗑️ AUTO REMOVE FINAL MESSAGE AFTER 30 SEC
      // ═══════════════════════════════════════════

      if (finalMessage?.messageID) {

        setTimeout(async () => {

          try {

            await api.unsendMessage(
              finalMessage.messageID
            );

            console.log(
              "[OWNER] Owner message removed after 30 seconds."
            );

          } catch (error) {

            console.log(
              "[OWNER] Auto remove error:",
              error.message
            );

          }

        }, 30000);
      }


      return finalMessage;


    } catch (error) {

      console.error(
        "[OWNER ERROR]",
        error.stack ||
        error.message ||
        error
      );


      // ═══════════════════════════════════════════
      // 🗑️ REMOVE LOADING IF ERROR
      // ═══════════════════════════════════════════

      if (loadingMessage?.messageID) {

        try {

          await api.unsendMessage(
            loadingMessage.messageID
          );

        } catch {}

      }


      // ═══════════════════════════════════════════
      // ❌ ERROR MESSAGE
      // ═══════════════════════════════════════════

      try {

        return await message.reply(
          "❌ Owner information চালাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।"
        );

      } catch {}

    }
  }
};
