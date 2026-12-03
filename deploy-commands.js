
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  ['comandos', 'Muestra los comandos de ChakaBot'],
  ['ping', 'Comprueba si ChakaBot está activo'],
  ['perfil', 'Muestra tu perfil'],
  ['servidor', 'Muestra información del servidor'],
  ['nivel', 'Consulta tu nivel']
].map(([name, description]) =>
  new SlashCommandBuilder()
    .setName(name)
    .setDescription(description)
    .toJSON()
);

const rest = new REST({ version: '10' })
  .setToken(process.env.DISCORD_TOKEN);

async function deploy() {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );

  console.log('Comandos registrados correctamente');
}

deploy().catch(console.error);
