
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`ChakaBot conectado como ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const commands = {
    comandos: 'Comandos disponibles: /comandos, /ping, /perfil, /servidor, /nivel',
    ping: `Pong! Latencia: ${client.ws.ping} ms`,
    perfil: `Tu usuario es ${interaction.user.username}`,
    servidor: `Servidor: ${interaction.guild.name}`,
    nivel: 'Tu sistema de niveles estará disponible próximamente.'
  };

  const response = commands[interaction.commandName];

  if (response) await interaction.reply(response);
});

client.login(process.env.DISCORD_TOKEN);
