const os = require("os");

module.exports = {
  config: {
    name: "runtime",
    aliases: ["rtm", "uptime"],
    version: "2.0.0",
    author: "𝐌𝐚𝐑𝐮𝐅",
    countDown: 3,
    role: 0,

    shortDescription: {
      en: "Show bot runtime"
    },

    longDescription: {
      en: "Shows bot uptime, RAM usage and CPU information."
    },

    description: {
      en: "Show bot runtime."
    },

    category: "system",

    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ message }) {
    try {
      // ━━━━━━━━━━━━━━━━━━━━━━━
      // ⏱️ BOT UPTIME
      // ━━━━━━━━━━━━━━━━━━━━━━━
      const uptime = process.uptime();

      const days = Math.floor(uptime / 86400);
      const hours = Math.floor((uptime % 86400) / 3600);
      const minutes = Math.floor((uptime % 3600) / 60);
      const seconds = Math.floor(uptime % 60);

      const runtime =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;

      // ━━━━━━━━━━━━━━━━━━━━━━━
      // 💾 RAM USAGE
      // ━━━━━━━━━━━━━━━━━━━━━━━
      const memory = process.memoryUsage();

      const ram =
        (memory.rss / 1024 / 1024).toFixed(2);

      // ━━━━━━━━━━━━━━━━━━━━━━━
      // 🖥️ CPU
      // ━━━━━━━━━━━━━━━━━━━━━━━
      const cpu =
        os.cpus()?.length || 0;

      // ━━━━━━━━━━━━━━━━━━━━━━━
      // 📊 MEMORY PERCENT
      // ━━━━━━━━━━━━━━━━━━━━━━━
      const totalMemory =
        os.totalmem() / 1024 / 1024;

      const usedMemory =
        memory.rss / 1024 / 1024;

      const memoryPercent =
        ((usedMemory / totalMemory) * 100).toFixed(2);

      // ━━━━━━━━━━━━━━━━━━━━━━━
      // 💬 MESSAGE
      // ━━━━━━━━━━━━━━━━━━━━━━━
      const msg = `
╭━━━━━━━━━━━━━━━━━━━━━━╮
        ⚡ 𝐁𝐎𝐓 𝐑𝐔𝐍𝐓𝐈𝐌𝐄
╰━━━━━━━━━━━━━━━━━━━━━━╯

╭─❖ ⏱️ 𝐔𝐏𝐓𝐈𝐌𝐄
│
│  ➜ ${runtime}
│
╰──────────────────────╯

╭─❖ 💾 𝐑𝐀𝐌 𝐔𝐒𝐀𝐆𝐄
│
│  ➜ ${ram} MB
│  ➜ ${memoryPercent}%
│
╰──────────────────────╯

╭─❖ 🖥️ 𝐒𝐘𝐒𝐓𝐄𝐌
│
│  ➜ CPU Core: ${cpu}
│  ➜ Platform: ${os.platform()}
│  ➜ Node.js: ${process.version}
│
╰──────────────────────╯

╭─❖ 🤖 𝐁𝐎𝐓 𝐒𝐓𝐀𝐓𝐔𝐒
│
│  ➜ 🟢 Online
│  ➜ ⚡ Running Smoothly
│
╰──────────────────────╯

╭━━━━━━━━━━━━━━━━━━━━━━╮
      ᴍᴇʜᴇᴅɪ ᴋʜᴀɴ
╰━━━━━━━━━━━━━━━━━━━━━━╯
`;

      return message.reply(msg);

    } catch (error) {
      console.error("Runtime Error:", error);

      return message.reply(
        "❌ Runtime দেখাতে সমস্যা হয়েছে।"
      );
    }
  }
};
