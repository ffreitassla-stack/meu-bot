require("dotenv").config();

const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.on("ready", () => console.log(`Logado como ${client.user.tag}`));

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content.trim().toLowerCase() === "!welcome") {
    const embed = new EmbedBuilder()
      .setTitle("🚀 BEM VINDO AO AFTER!")
      .setDescription(
        "Nosso servidor é o ponto de encontro perfeito pra quem quer viver conexões reais, criar laços fortes e compartilhar momentos que marcam de verdade.\n\n" +
        "Aqui a gente entra na mesma frequência, troca ideia, fortalece amizades e constrói histórias juntos. Cada conversa é uma nova experiência, cada pessoa é uma nova sintonia."
      )
      .setColor(0x2ECC71)
      .setImage("https://cdn.discordapp.com/attachments/1468782937200791665/1474848442164445224/file_000000004f1071f5819592e4f0eeb6cb.png?ex=699b5725&is=699a05a5&hm=786c10a91e32f198c89712e2de016c6a9ec97a11af162f85d9da9e00347fa01e&")
      .setFooter({ text: "Copyright © After" });

    await message.channel.send({ embeds: [embed] });
  }
});

client.login(process.env.TOKEN);