import { Client } from 'meowsab';
import { group, access } from "./system/control.js";
import UltraDB from "./system/UltraDB.js";
import sub from './sub.js';

/* =========== Client ========== */
const client = new Client({
  phoneNumber: '967734643136', // Bot number
  prefix: [".", "/", "!"],
  fromMe: false, 
  owners: [
  // Owner 1
    { name: "𝑮𝑶𝑲𝑶", lid: "249123780047@lid", jid: "249123780047@s.whatsapp.net" },
  // Owner 2
    { name: "GOKO", lid: "249905555305@lid", jid: "249905555305@s.whatsapp.net" },
  // Owner 3
    { name: "GOKO", jid: "201101989188@s.whatsapp.net", lid: "959666432747@lid" },
  // Owner 4 
   { name: "GOKO", jid: "201101989188@s.whatsapp.net", lid: "959666432747@lid" }
  ],
  settings: { noWelcome: true },
  commandsPath: './plugins'
});

client.onGroupEvent(group);
client.onCommandAccess(access);

/* =========== Database ========== */
if (!global.db) {
    global.db = new UltraDB();
}

/* =========== Config ========== */
const { config } = client;
config.info = { 
  nameBot: "𝑶𝑩𝑰𝑻𝑶 ┇🩸┇ 𝑩𝑶𝑻", 
  nameChannel: "𝑶𝑩𝑰𝑻𝑶 ┇🩸┇ 𝑪𝑯𝑨𝑵𝑵𝑬𝑳", 
  idChannel: "120363414527385451@newsletter",
  urls: {
    repo: "https://github.com/deveni0/Pomni-AI",
    api: "https://emam-api.web.id",
    channel: "https://whatsapp.com/channel/0029VbEL6779hXF8x6KQ4d0y"
  },
  copyright: { 
    pack: '𝑶𝑩𝑰𝑻𝑶 ┇🩸┇ 𝑩𝑶𝑻', 
    author: '𝑶𝑩𝑰𝑻𝑶 ┇🩸┇ 𝑩𝑶𝑻'
  },
  images: [
    "https://cdn.phototourl.com/anon/2026-12-14-d024e3ff-d9e7-4c67-88f1-77e8dcd5d370.jpg",
    "https://cdn.phototourl.com/anon/2026-12-14-d024e3ff-d9e7-4c67-88f1-77e8dcd5d370.jpg",
    "https://cdn.phototourl.com/anon/2026-12-14-d024e3ff-d9e7-4c67-88f1-77e8dcd5d370.jpg"
  ]
};

/* =========== Start ========== */
client.start();

setTimeout(async () => {
if (client.commandSystem) { 
sub(client)
  }
}, 2000);


/* =========== Catch Errors ========== */
process.on('uncaughtException', (e) => {
    if (e.message.includes('rate-overlimit')) {}
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err)
});


/* 
=========== Memory Monitor ========== 

setInterval(() => {
    const used = process.memoryUsage().rss / 1024 / 1024
    if (used > 800) {
        console.log(`🔄 Bot memory full (${used.toFixed(1)}MB), restarting...`)
        process.exit(1) 
    }
}, 300_000) 

*/