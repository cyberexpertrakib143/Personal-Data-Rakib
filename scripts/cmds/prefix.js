const fs = require("fs-extra");
const moment = require("moment-timezone");

const getStreamFromURL = global.utils.getStreamFromURL;

// ==================== VIDEO LIST ====================
const gifList = [
  "https://files.catbox.moe/tjhylq.mp4",
  "https://files.catbox.moe/qo2asu.mp4",
  "https://files.catbox.moe/jqjp2r.mp4",
  "https://files.catbox.moe/nm10q6.mp4",
  "https://files.catbox.moe/okfub6.mp4",
  "https://files.catbox.moe/pwe8d2.mp4",
  "https://files.catbox.moe/7hdws4.mp4",
  "https://files.catbox.moe/yzpag9.mp4"
];

const getRandomGif = () =>
  gifList[Math.floor(Math.random() * gifList.length)];

module.exports = {
  config: {
    name: "prefix",
    version: "2.3",
    author: "Farhan-Khan",
    countDown: 5,
    role: 2,
    description: "Change & show bot prefix",
    category: "config"
  },

  langs: {
    en: {
      usage:
        "❌ 𝐔𝐬𝐚𝐠𝐞:\n" +
        "➤ 𝐩𝐫𝐞𝐟𝐢𝐱 — Show prefix\n" +
        "➤ 𝐩𝐫𝐞𝐟𝐢𝐱 <𝐧𝐞𝐰𝐏𝐫𝐞𝐟𝐢𝐱> — Change group prefix\n" +
        "➤ 𝐩𝐫𝐞𝐟𝐢𝐱 <𝐧𝐞𝐰𝐏𝐫𝐞𝐟𝐢𝐱> -𝐠 — Change global prefix\n" +
        "➤ 𝐩𝐫𝐞𝐟𝐢𝐱 𝐫𝐞𝐬𝐞𝐭 — Reset group prefix",

      reset:
        "✅ 𝐏𝐫𝐞𝐟𝐢𝐱 𝐫𝐞𝐬𝐞𝐭 𝐬𝐮𝐜𝐜𝐞𝐬𝐬𝐟𝐮𝐥!\n" +
        "🔰 𝐒𝐲𝐬𝐭𝐞𝐦 𝐩𝐫𝐞𝐟𝐢𝐱: %1",

      onlyAdmin:
        "⛔ 𝐎𝐧𝐥𝐲 𝐛𝐨𝐭 𝐚𝐝𝐦𝐢𝐧 𝐜𝐚𝐧 𝐜𝐡𝐚𝐧𝐠𝐞 𝐠𝐥𝐨𝐛𝐚𝐥 𝐩𝐫𝐞𝐟𝐢𝐱.",

      confirmGlobal:
        "__________________________________\n" +
        "🗨️ = 𝐆𝐥𝐨𝐛𝐚𝐥 𝐏𝐫𝐞𝐟𝐢𝐱 𝐂𝐡𝐚𝐧𝐠𝐞 𝐑𝐞𝐪𝐮𝐞𝐬𝐭𝐞𝐝.\n" +
        "👉 = 𝐑𝐞𝐚𝐜𝐭 𝐰𝐢𝐭𝐡 𝐞𝐦𝐨𝐣𝐢 𝐭𝐨 𝐜𝐨𝐧𝐟𝐢𝐫𝐦. ✅\n" +
        "__________________________________",

      confirmThisThread:
        "__________________________________\n" +
        "🗨️ = 𝐆𝐫𝐨𝐮𝐩 𝐏𝐫𝐞𝐟𝐢𝐱 𝐂𝐡𝐚𝐧𝐠𝐞 𝐑𝐞𝐪𝐮𝐞𝐬𝐭𝐞𝐝.\n" +
        "👉 = 𝐑𝐞𝐚𝐜𝐭 𝐰𝐢𝐭𝐡 𝐞𝐦𝐨𝐣𝐢 𝐭𝐨 𝐜𝐨𝐧𝐟𝐢𝐫𝐦. ✅\n" +
        "__________________________________",

      successGlobal:
        "✅ 𝐆𝐑𝐎𝐔𝐏 𝐏𝐑𝐄𝐅𝐈𝐗 𝐂𝐇𝐀𝐍𝐆𝐄𝐃!\n" +
        "🆕 𝐍𝐄𝐖 𝐏𝐑𝐄𝐅𝐈𝐗: %1",

      successThisThread:
        "✅ 𝐆𝐑𝐎𝐔𝐏 𝐏𝐑𝐄𝐅𝐈𝐗 𝐂𝐇𝐀𝐍𝐆𝐄𝐃!\n" +
        "🆕 𝐍𝐄𝐖 𝐏𝐑𝐄𝐅𝐈𝐗: %1"
    }
  },

  // ==================== ON START ====================
  onStart: async function ({
    message,
    role,
    args,
    commandName,
    event,
    threadsData,
    getLang
  }) {

    // ==================== SHOW PREFIX ====================
    if (!args[0]) {

      const gif = getRandomGif();

      const systemPrefix =
        global.GoatBot.config.prefix;

      const groupPrefix =
        global.utils.getPrefix(event.threadID);

      const threadInfo =
        await threadsData.get(event.threadID);

      const groupName =
        threadInfo?.threadName || "Unknown Group";

      const time = moment()
        .tz("Asia/Dhaka")
        .format("hh:mm A");

      const date = moment()
        .tz("Asia/Dhaka")
        .format("DD MMM YYYY");

      const owner = "𝐌𝙴ʜ𝐄ᴅ𝐈";

      return message.reply({
        body:
`       ╭━━━〔《𓆩𝐏𝐑𝐄𝐅𝐈𝐗𓆪》〕━━━╮
      ┃
      ┃       🏷️『𝐆𝐑𝐎𝐔𝐏』: ↓
      ┃
        ✦⋆⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⋆✦
      ┃     《 ${groupName} 》
        ✦⋆⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⋆✦
      ┃
      ┃🔰『𝐒𝐘𝐒𝐓𝐄𝐌』: 《 ${systemPrefix} 》
      ┃
      ┃💬『𝐆𝐑𝐎𝐔𝐏』: 《 ${groupPrefix} 》
      ┃
      ┃⏰『𝐓𝐈𝐌𝐄』: 《 ${time} 》
      ┃
      ┃📅『𝐃𝐀𝐓𝐄』: 《 ${date} 》
      ┃
      ┃👑『𝐎𝐖𝐍𝐄𝐑』: 《 ${owner} 》
      ┃
      ┃⚡『𝐒𝐓𝐀𝐓𝐔𝐒』: 《 𝐎𝐍𝐋𝐈𝐍𝐄 》
      ┃
      ╰━━━〔《𓆩𝐌𝙴ʜ𝐄ᴅ𝐈𓆪》〕━━━╯`,
        attachment: await getStreamFromURL(gif)
      });
    }

    // ==================== RESET PREFIX ====================
    if (args[0].toLowerCase() === "reset") {

      await threadsData.set(
        event.threadID,
        null,
        "data.prefix"
      );

      return message.reply(
        getLang(
          "reset",
          global.GoatBot.config.prefix
        )
      );
    }

    // ==================== NEW PREFIX ====================
    const newPrefix = args[0];

    // -g দিলে Global Prefix
    const setGlobal = args[1] === "-g";

    // ==================== ADMIN CHECK ====================
    if (setGlobal && role < 2) {
      return message.reply(
        getLang("onlyAdmin")
      );
    }

    // ==================== CONFIRM MESSAGE ====================
    const confirmMsg = setGlobal
      ? getLang("confirmGlobal")
      : getLang("confirmThisThread");

    const gif = getRandomGif();

    return message.reply(
      {
        body: confirmMsg,
        attachment: await getStreamFromURL(gif)
      },
      (err, info) => {

        if (err) return;

        global.GoatBot.onReaction.set(
          info.messageID,
          {
            commandName,
            author: event.senderID,
            newPrefix,
            setGlobal
          }
        );
      }
    );
  },

  // ==================== ON REACTION ====================
  onReaction: async function ({
    event,
    message,
    threadsData,
    Reaction,
    getLang
  }) {

    // শুধু যে Prefix change করেছে তার reaction কাজ করবে
    if (event.userID !== Reaction.author)
      return;

    global.GoatBot.onReaction.delete(
      event.messageID
    );

    // ==================== GLOBAL PREFIX ====================
    if (Reaction.setGlobal) {

      global.GoatBot.config.prefix =
        Reaction.newPrefix;

      fs.writeFileSync(
        global.client.dirConfig,
        JSON.stringify(
          global.GoatBot.config,
          null,
          2
        )
      );

      return message.reply(
        getLang(
          "successGlobal",
          Reaction.newPrefix
        )
      );
    }

    // ==================== GROUP PREFIX ====================
    await threadsData.set(
      event.threadID,
      Reaction.newPrefix,
      "data.prefix"
    );

    return message.reply(
      getLang(
        "successThisThread",
        Reaction.newPrefix
      )
    );
  }
};
