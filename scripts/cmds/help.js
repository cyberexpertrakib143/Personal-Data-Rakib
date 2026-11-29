const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");

// ═══════════════════════════════════════════════
// ⏳ DELAY FUNCTION
// ═══════════════════════════════════════════════

const sleep = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));


// ═══════════════════════════════════════════════
// 🤖 HELP COMMAND
// ═══════════════════════════════════════════════

module.exports = {

  config: {

    role: 2,

    name: "help",

    aliases: ["menu"],

    version: "13.0",

    author: "HRIDOY",

    countDown: 20,

    shortDescription:
      "Animated Help Menu With Category Filter",

    longDescription:
      "Animated help menu with category filter, command info and random video.",

    category: "System",

    guide:
      "{pn}help [command | all]"
  },


  // ═══════════════════════════════════════════════
  // 🚀 ON START
  // ═══════════════════════════════════════════════

  onStart: async function ({
    message,
    args,
    prefix,
    api
  }) {

    let loadingMessage = null;

    try {

      // ═══════════════════════════════════════════
      // 📦 COMMAND MAP
      // ═══════════════════════════════════════════

      const commandsMap =
        global.GoatBot?.commands;

      if (!commandsMap) {

        return await message.reply(
          "❌ Command list পাওয়া যায়নি।"
        );
      }


      const categories = {};
      const commands = [];


      // ═══════════════════════════════════════════
      // 🎨 CATEGORY ICONS
      // ═══════════════════════════════════════════

      const categoryIcons = {

        "Admin": "⚜️",

        "AI": "🧠",

        "Group": "👥",

        "Image": "🖼️",

        "Game": "🎮",

        "Love": "💗",

        "Tag Fun": "🏷️",

        "NSFW": "🔞",

        "Media": "🎬",

        "System": "⚙️",

        "Utility": "🛠️",

        "Others": "📦"
      };


      // ═══════════════════════════════════════════
      // 📋 ALLOWED CATEGORIES
      // ═══════════════════════════════════════════

      const allowedCategories = [

        "AI",

        "Group",

        "Image",

        "Game",

        "Love",

        "Tag Fun",

        "Media"
      ];


      // ═══════════════════════════════════════════
      // 🎯 CHECK ALL
      // ═══════════════════════════════════════════

      const showAll =
        args[0] &&
        args[0].toLowerCase() === "all";


      // ═══════════════════════════════════════════
      // 🔎 SINGLE COMMAND INFO
      // ═══════════════════════════════════════════

      if (
        args[0] &&
        !showAll
      ) {

        const cmd =
          commandsMap.get(
            args[0].toLowerCase()
          );


        if (!cmd) {

          return await message.reply(
`❌ | Command not found!

💡 Try:
${prefix}help all`
          );
        }


        // ═══════════════════════════════════════
        // ✨ COMMAND INFO LOADING
        // ═══════════════════════════════════════

        const infoLoadingFrames = [

          "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗖𝗼𝗺𝗺𝗮𝗻𝗱 𝗜𝗻𝗳𝗼...\n▰▱▱▱▱▱▱▱▱▱ 10%",

          "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗖𝗼𝗺𝗺𝗮𝗻𝗱 𝗜𝗻𝗳𝗼...\n▰▰▰▱▱▱▱▱▱▱ 30%",

          "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗖𝗼𝗺𝗺𝗮𝗻𝗱 𝗜𝗻𝗳𝗼...\n▰▰▰▰▰▱▱▱▱▱ 50%",

          "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗖𝗼𝗺𝗺𝗮𝗻𝗱 𝗜𝗻𝗳𝗼...\n▰▰▰▰▰▰▰▱▱▱ 70%",

          "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗖𝗼𝗺𝗺𝗮𝗻𝗱 𝗜𝗻𝗳𝗼...\n▰▰▰▰▰▰▰▰▰▱ 90%",

          "✅ 𝗖𝗼𝗺𝗺𝗮𝗻𝗱 𝗜𝗻𝗳𝗼 𝗥𝗲𝗮𝗱𝘆!\n▰▰▰▰▰▰▰▰▰▰ 100%"
        ];


        loadingMessage =
          await message.reply(
            infoLoadingFrames[0]
          );


        if (
          loadingMessage?.messageID
        ) {

          for (
            let i = 1;
            i < infoLoadingFrames.length;
            i++
          ) {

            await sleep(500);

            try {

              await api.editMessage(
                infoLoadingFrames[i],
                loadingMessage.messageID
              );

            } catch {}
          }


          await sleep(500);


          try {

            await api.unsendMessage(
              loadingMessage.messageID
            );

          } catch {}

          loadingMessage = null;
        }


        // ═══════════════════════════════════════
        // 💎 COMMAND INFO TEXT
        // ═══════════════════════════════════════

        const commandInfo =
`彡 𝗖𝗢𝗠𝗠𝗔𝗡𝗗 𝗜𝗡𝗙𝗢 彡

  📌  𝗡𝗮𝗺𝗲        : ${cmd.config.name}

  🗂️  𝗖𝗮𝘁𝗲𝗴𝗼𝗿𝘆     : ${
    categoryIcons[cmd.config.category] || "📦"
  } ${cmd.config.category || "Others"}

  📝  𝗗𝗲𝘀𝗰𝗿𝗶𝗽𝘁𝗶𝗼𝗻   : ${
    typeof cmd.config.shortDescription === "object"
      ? cmd.config.shortDescription.en || "N/A"
      : cmd.config.shortDescription || "N/A"
  }

  💡  𝗨𝘀𝗮𝗴𝗲        : ${prefix}${cmd.config.name}

  🔖  𝗔𝗹𝗶𝗮𝘀𝗲𝘀       : ${
    cmd.config.aliases
      ? cmd.config.aliases.join(", ")
      : "None"
  }`;


        return await message.reply(
          commandInfo
        );
      }


      // ═══════════════════════════════════════════
      // 📂 BUILD CATEGORY SYSTEM
      // ═══════════════════════════════════════════

      for (
        const [name, cmd]
        of commandsMap
      ) {

        const cat =
          cmd.config.category ||
          "Others";


        if (
          !showAll &&
          !allowedCategories.includes(cat)
        ) {
          continue;
        }


        if (!categories[cat]) {
          categories[cat] = [];
        }


        categories[cat].push(name);

        commands.push(name);
      }


      // ═══════════════════════════════════════════
      // 🔤 SORT COMMANDS
      // ═══════════════════════════════════════════

      for (
        const cat in categories
      ) {

        categories[cat].sort();
      }


      // ═══════════════════════════════════════════
      // ✨ LOADING ANIMATION
      // ═══════════════════════════════════════════

      const loadingFrames = [

        "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗛𝗲𝗹𝗽 𝗠𝗲𝗻𝘂...\n▰▱▱▱▱▱▱▱▱▱ 10%",

        "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗛𝗲𝗹𝗽 𝗠𝗲𝗻𝘂...\n▰▰▰▱▱▱▱▱▱▱ 30%",

        "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗛𝗲𝗹𝗽 𝗠𝗲𝗻𝘂...\n▰▰▰▰▰▱▱▱▱▱ 50%",

        "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗛𝗲𝗹𝗽 𝗠𝗲𝗻𝘂...\n▰▰▰▰▰▰▰▱▱▱ 70%",

        "⏳ 𝗟𝗼𝗮𝗱𝗶𝗻𝗴 𝗛𝗲𝗹𝗽 𝗠𝗲𝗻𝘂...\n▰▰▰▰▰▰▰▰▰▱ 90%",

        "✅ 𝗛𝗲𝗹𝗽 𝗠𝗲𝗻𝘂 𝗥𝗲𝗮𝗱𝘆!\n▰▰▰▰▰▰▰▰▰▰ 100%"
      ];


      // ═══════════════════════════════════════════
      // 📩 SEND LOADING
      // ═══════════════════════════════════════════

      loadingMessage =
        await message.reply(
          loadingFrames[0]
        );


      // ═══════════════════════════════════════════
      // 🔄 EDIT SAME LOADING MESSAGE
      // ═══════════════════════════════════════════

      if (
        loadingMessage?.messageID
      ) {

        for (
          let i = 1;
          i < loadingFrames.length;
          i++
        ) {

          await sleep(500);

          try {

            await api.editMessage(
              loadingFrames[i],
              loadingMessage.messageID
            );

          } catch (error) {

            console.log(
              "[HELP] Loading edit error:",
              error.message
            );
          }
        }


        // 100% একটু থাকবে
        await sleep(500);


        // ═══════════════════════════════════════
        // 🗑️ DELETE ONLY LOADING
        // ═══════════════════════════════════════

        try {

          await api.unsendMessage(
            loadingMessage.messageID
          );

        } catch {}

        loadingMessage = null;
      }


      // ═══════════════════════════════════════════
      // 🕒 DATE & TIME
      // ═══════════════════════════════════════════

      const now =
        new Date();


      const dateStr =
        now.toLocaleDateString(
          "en-US",
          {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "Asia/Dhaka"
          }
        );


      const timeStr =
        now.toLocaleTimeString(
          "en-US",
          {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
            timeZone: "Asia/Dhaka"
          }
        );


      // ═══════════════════════════════════════════
      // ⚡ UPTIME
      // ═══════════════════════════════════════════

      const uptimeSeconds =
        process.uptime();


      const upDays =
        Math.floor(
          uptimeSeconds / 86400
        );


      const upHours =
        Math.floor(
          (uptimeSeconds % 86400) / 3600
        );


      const upMinutes =
        Math.floor(
          (uptimeSeconds % 3600) / 60
        );


      const upSeconds =
        Math.floor(
          uptimeSeconds % 60
        );


      const uptimeStr =
        `${upDays}d ${upHours}h ${upMinutes}m ${upSeconds}s`;


      // ═══════════════════════════════════════════
      // 💎 HELP MENU TEXT
      // ═══════════════════════════════════════════

      let msg =
`彡 𝗧𝗢𝗥𝗨 𝗛𝗘𝗟𝗣 𝗣𝗔𝗡𝗘𝗟 彡

   📦  𝗧𝗼𝘁𝗮𝗹 𝗖𝗼𝗺𝗺𝗮𝗻𝗱𝘀 : ${commands.length}

   🔑  𝗕𝗼𝘁 𝗣𝗿𝗲𝗳𝗶𝘅    : 『 ${prefix} 』

   🟢  𝗦𝘁𝗮𝘁𝘂𝘀        : Active

   📅  𝗗𝗮𝘁𝗲          : ${dateStr}

   🕒  𝗧𝗶𝗺𝗲 (𝗕𝗗)     : ${timeStr}

   ⏱️  𝗨𝗽𝘁𝗶𝗺𝗲       : ${uptimeStr}

   ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬

`;


      // ═══════════════════════════════════════════
      // 📂 CATEGORY LIST
      // ═══════════════════════════════════════════

      for (
        const [cat, cmds]
        of Object.entries(categories)
      ) {

        const icon =
          categoryIcons[cat] || "📦";


        msg +=
`┌─「 ${icon}  ${cat.toUpperCase()} 」
`;


        for (
          let i = 0;
          i < cmds.length;
          i += 2
        ) {

          const left =
            cmds[i];

          const right =
            cmds[i + 1];


          if (right) {

            msg +=
              `│  ✧ ${left}   ✧ ${right}\n`;

          } else {

            msg +=
              `│  ✧ ${left}\n`;
          }
        }


        msg +=
`└───────────────

`;
      }


      // ═══════════════════════════════════════════
      // 🤖 BOT INFO
      // ═══════════════════════════════════════════

      msg +=
`彡 𝗕𝗢𝗧 𝗜𝗡𝗙𝗢 彡

   👤  𝗔𝗱𝗺𝗶𝗻     : ᴍᴀɪsʜᴀ

   📩  𝗥𝗲𝗽𝗼𝗿𝘁    : ${prefix}callad (yourmsg)

   ℹ️  𝗖𝗺𝗱 𝗜𝗻𝗳𝗼  : ${prefix}help <command>

   ⚡  𝗣𝗼𝘄𝗲𝗿𝗲𝗱 𝗕𝘆 : ᴍᴇʜᴇᴅɪ`;


      // ═══════════════════════════════════════════
      // 🎬 RANDOM VIDEO LINKS
      // ═══════════════════════════════════════════

      const videoURLs = [

        "https://files.catbox.moe/69zx16.mp4",

        "https://files.catbox.moe/w4b2v9.mp4",

        "https://files.catbox.moe/6u4hri.mp4",

        "https://files.catbox.moe/aimkjt.mp4"
      ];


      const randomVideoURL =
        videoURLs[
          Math.floor(
            Math.random() *
            videoURLs.length
          )
        ];


      // ═══════════════════════════════════════════
      // 📁 CACHE DIRECTORY
      // ═══════════════════════════════════════════

      const cacheDir =
        path.join(
          __dirname,
          "cache"
        );


      await fs.ensureDir(
        cacheDir
      );


      const videoName =
        path.basename(
          randomVideoURL
        );


      const videoPath =
        path.join(
          cacheDir,
          videoName
        );


      let attachment = null;


      // ═══════════════════════════════════════════
      // 📥 DOWNLOAD VIDEO
      // ═══════════════════════════════════════════

      try {

        if (
          !fs.existsSync(videoPath) ||
          fs.statSync(videoPath).size < 1000
        ) {

          if (fs.existsSync(videoPath)) {
            await fs.remove(videoPath);
          }


          const response =
            await axios({

              method: "GET",

              url: randomVideoURL,

              responseType: "stream",

              timeout: 60000,

              maxRedirects: 5,

              headers: {
                "User-Agent":
                  "Mozilla/5.0"
              }
            });


          const writer =
            fs.createWriteStream(
              videoPath
            );


          response.data.pipe(
            writer
          );


          await new Promise(
            (resolve, reject) => {

              writer.on(
                "finish",
                resolve
              );

              writer.on(
                "error",
                reject
              );

              response.data.on(
                "error",
                reject
              );
            }
          );
        }


        // ═══════════════════════════════════════
        // 🎥 CREATE STREAM
        // ═══════════════════════════════════════

        if (
          fs.existsSync(videoPath) &&
          fs.statSync(videoPath).size > 1000
        ) {

          attachment =
            fs.createReadStream(
              videoPath
            );
        }

      } catch (error) {

        console.error(
          "[HELP] Video download error:",
          error.message
        );

        attachment = null;
      }


      // ═══════════════════════════════════════════
      // 💎 FINAL MESSAGE
      // ⭐ SAME STYLE AS INFO / OWNER / HEY
      // ═══════════════════════════════════════════

      const finalMessage =
        await message.reply({

          body: msg,

          attachment: attachment

        });


      console.log(
        "[HELP] ✅ Help text + video sent together"
      );


      // ═══════════════════════════════════════════
      // 🗑️ AUTO DELETE AFTER 30 SECONDS
      // ═══════════════════════════════════════════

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
        "[HELP ERROR]",
        error.stack ||
        error.message ||
        error
      );


      // ═══════════════════════════════════════════
      // 🗑️ REMOVE ONLY LOADING MESSAGE
      // ═══════════════════════════════════════════

      if (
        loadingMessage?.messageID
      ) {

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
          "❌ Help menu চালাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।"
        );

      } catch {}
    }
  }
};
            
