const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on("ready", () => {
  console.log("Bot Online!");
});

client.on("messageCreate", (msg) => {
  if (msg.content === "hi") {
    msg.reply("Hello 😄");
  }
});

client.login(process.env.TOKEN);
