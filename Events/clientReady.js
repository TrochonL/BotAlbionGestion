const loadSlashCommand = require("../Loader/loadSlashCommands");

module.exports = async bot => {

    await  loadSlashCommand(bot);

    console.log(`✅ Connecté en tant que ${bot.user.tag}`);
}